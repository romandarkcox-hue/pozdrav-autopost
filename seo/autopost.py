"""Автопостинг в Telegram-канал (и, если настроено, в группу ВКонтакте): одна публикация в день.
  python seo/autopost.py                     — опубликовать пост на сегодня
  python seo/autopost.py --dry-run           — только показать, что будет опубликовано
  python seo/autopost.py --dry-run --date 2026-12-22   — посмотреть пост на другую дату
  python seo/autopost.py --dry-run --image             — и сохранить картинку поста в Документы\\pozdrav-post-preview.jpg
Что выбирается (по порядку): праздник сегодня → праздник через 1–2 дня → именины сегодня → «поздравление дня».
Тексты берутся прямо с сайта (content/*.json, data/imena.json, календарь в assets/app.js). Повторы не публикуются.

Настройки — в файле ..\\..\\pozdrav-autopost.txt (рядом с папкой проекта, не выкладывается на сайт):
  telegram_token=123456:ABC...      токен бота от @BotFather
  telegram_chat=@имя_канала         бот должен быть администратором канала
  vk_token=...                      (необязательно) ключ доступа пользователя-админа группы с правами wall, groups, offline
  vk_group_id=123456                (необязательно) номер группы без минуса
"""
import os, re, sys, time, json, random, hashlib, datetime, urllib.request, urllib.parse, urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
DOCS = os.path.dirname(SRC)
CONF = os.path.join(DOCS, "pozdrav-autopost.txt")
STATE = os.environ.get("AUTOPOST_STATE") or os.path.join(DOCS, "pozdrav-autopost-state.json")   # на GitHub — data/autopost-state.json в репозитории
SITE = "https://pozdrav-tut.ru"
UTM = "utm_source=telegram&utm_medium=social&utm_campaign=autopost"
MON = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
# разделы для «поздравления дня»: файл, кому (для заголовка), ссылка
DAILY = [("mame", "маме"), ("podruge", "подруге"), ("kollege", "коллеге"), ("drugu", "другу"), ("pape", "папе"), ("sestre", "сестре"),
         ("muzhu", "мужу"), ("zhene", "жене"), ("babushke", "бабушке"), ("bratu", "брату"), ("docheri", "дочери"), ("synu", "сыну"),
         ("zhenshchine", "женщине"), ("muzhchine", "мужчине"), ("rukovoditelyu", "руководителю"), ("uchitelyu", "учителю")]

load = lambda f: json.load(open(os.path.join(SRC, *f.split("/")), encoding="utf-8"))
js = open(os.path.join(SRC, "assets", "app.js"), encoding="utf-8").read()
HOLIDAYS = re.findall(r"\['(\d\d\.\d\d)', '([^']+)', '(\w+)'\]", js.split("const HOLIDAYS")[1].split("];")[0])
NAMEDAYS = dict(re.findall(r"\['(\d\d\.\d\d)', '([^']+)'\]", js.split("const NAMES")[1].split("];")[0]))
PRAZ = load("content/prazdniki.json")
HPAGE = {x["tag"]: x["slug"] for x in PRAZ["subpages"]}
IMENA = load("data/imena.json")
NAMEPAGE = {n[1]: n for n in IMENA["names"]}            # Анна -> [slug, Анна, Анне, Аня, f]

def state():
    try: return json.load(open(STATE, encoding="utf-8"))
    except Exception: return {"used": [], "posted": {}}
h = lambda t: hashlib.md5(t.encode()).hexdigest()[:12]
def pick(texts, used, seed, short_first=False):
    fresh = [t for t in texts if h(t) not in used] or texts
    if short_first: fresh = sorted(fresh, key=len)[: max(3, len(fresh) // 2)]   # для поста лучше покороче
    return random.Random(seed).choice(fresh)
def pz(n): return f"{n} " + ("поздравление" if n % 10 == 1 and n % 100 != 11 else "поздравления" if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else "поздравлений")
def link(path): return f"{SITE}{path}{'&' if '?' in path else '?'}{UTM}"
def fill(t, name, g): return re.sub(r"\[([^|\]]*)\|([^\]]*)\]", lambda m: m.group(1) if g == "m" else m.group(2), t).replace("{name}", name)

def look(tag):
    """иллюстрация и цвет картинки для праздника"""
    if tag in ("ny", "xmas", "oldny"): return "elka", "ny"
    return {"mar8": ("zhenshchine", "pink"), "feb23": ("muzhchine", "ny"), "val": ("devushke", "pink"), "mama": ("mame", "pink"),
            "teacher": ("uchitelyu", "peach"), "knowledge": ("uchitelyu", "peach")}.get(tag, ("prazdniki", "peach"))

# Большие праздники анонсируем заранее: за сколько дней. В окне анонса пост через день (за 11, 9, 7… и 1 день),
# каждый раз для разных адресатов — по фильтрам страницы праздника (коллегам, маме, в стихах…).
MAJOR = {"ny": 12, "val": 7, "feb23": 7, "mar8": 7}
# «Поздравление дня» через день чередуется: близкие (DAILY) и отдельные страницы — профессии, юбилеи, годовщины.
_ex = {sec: load(f"content/{sec}.json")["subpages"] for sec in ("professii", "yubiley", "godovshchina")}
EXTRA = [(sec, _ex[sec][k % len(_ex[sec])]) for k in range(max(map(len, _ex.values()))) for sec in _ex]   # по очереди: профессия, юбилей, годовщина
def dney(n): return "день" if n % 10 == 1 and n % 100 != 11 else "дня" if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else "дней"

def hol_texts(tag, f=None):
    return [g["text"] for g in PRAZ["greetings"] if tag in g["t"] and (f is None or f in g["t"]) and ("\n" not in g["text"] or f == "stih")]

def make_post(day, st):
    used, seed = set(st["used"]), day.toordinal()
    dd = lambda d: d.strftime("%d.%m")
    hol = {k: (n, i) for k, n, i in HOLIDAYS}
    page = lambda tag: f"/prazdniki/{HPAGE[tag]}/" if tag in HPAGE else "/prazdniki/"
    # 1. праздник сегодня
    if dd(day) in hol:
        name, tag = hol[dd(day)]
        texts = [t for t in hol_texts(tag) if "наступающ" not in t.lower()]     # в сам праздник «с наступающим» не к месту
        if texts:
            t = pick(texts, used, seed, True)
            return {"img": (name, *look(tag)), "title": f"🎉 Сегодня — {name}!", "text": t, "more": f"Ещё {pz(len(texts))} к празднику — на сайте:", "url": link(page(tag)), "button": "Выбрать поздравление"}
    # 2. анонс большого праздника: через день в окне MAJOR, каждый раз другим адресатам
    for k in range(1, max(MAJOR.values()) + 1):
        d = day + datetime.timedelta(days=k)
        if dd(d) not in hol: continue
        name, tag = hol[dd(d)]
        if tag not in MAJOR or k > MAJOR[tag] or k % 2 == 0: continue
        sub = next((x for x in PRAZ["subpages"] if x["tag"] == tag), {})
        variants = [f for f in sub.get("filters", []) if len(hol_texts(tag, f[0])) >= 2] or [[None, ""]]
        code, label = variants[((MAJOR[tag] - k) // 2) % len(variants)]
        texts = hol_texts(tag, code) or hol_texts(tag)
        t = pick(texts, used, seed, code != "stih")
        when = "Завтра" if k == 1 else f"Через {k} {dney(k)}"
        whom = f" · {label}" if label else ""
        return {"img": (f"{when} — {name}", *look(tag)), "title": f"📅 {when} — {name}{whom}", "text": t,
                "more": f"Ещё {pz(len(hol_texts(tag)))} к празднику — на сайте:", "url": link(page(tag)), "button": "Все поздравления к празднику"}
    # 3. именины сегодня
    if dd(day) in NAMEDAYS:
        names = [n.strip() for n in NAMEDAYS[dd(day)].split(",")]
        main = next((n for n in names if n in NAMEPAGE), names[0])
        info = NAMEPAGE.get(main)
        g = info[4] if info else ("f" if main[-1] in "аяь" else "m")
        short = info[3] if info else main
        tpls = [x["text"] for x in load("content/imeniny.json")["greetings"] if "late" not in x["t"] and "\n" not in x["text"] and "vy" not in x["t"]]
        t = fill(pick(tpls, used, seed, True), short, g)
        pg = f"/po-imeni/{info[0]}/" if info else f"/imeniny/?n={urllib.parse.quote(main)}"
        return {"img": (f"С днём ангела, {short}!", "imena", "lilac"), "title": f"😇 Сегодня именины: {', '.join(names)}", "text": t, "more": "Поздравления с именем — на сайте:", "url": link(pg), "button": f"Поздравления с именем {short}"}
    # 4. поздравление дня: через день близким / профессии, юбилеи, годовщины
    theme = ("pink", "peach")[seed % 2]
    if seed % 2:
        sec, x = EXTRA[(seed // 2) % len(EXTRA)]
        data = load(f"content/{sec}.json")
        texts = [g["text"] for g in data["greetings"] if x["tag"] in g["t"] and "\n" not in g["text"] and len(g["text"]) < 420]
        if texts:
            t = pick(texts, used, seed, False); crumb = x["crumb"]
            title, img = {"professii": (f"💼 Поздравление дня — {crumb.lower()}", f"Поздравление {crumb.lower()}"),
                          "yubiley": (f"🎂 Поздравление с юбилеем — {crumb}", f"С юбилеем — {crumb}"),
                          "godovshchina": (f"💍 Годовщина свадьбы: {crumb}", f"Годовщина свадьбы: {crumb}")}[sec]
            return {"img": (img, sec, theme), "title": title, "text": t, "more": f"Ещё {pz(len(texts))} — на сайте:",
                    "url": link(f"/{sec}/{x['slug']}/"), "button": "Все поздравления"}
    slug, whom = DAILY[(seed // 2) % len(DAILY)]
    data = load(f"content/{slug}.json")
    texts = [g["text"] for g in data["greetings"] if "\n" not in g["text"] and len(g["text"]) < 420]
    t = pick(texts, used, seed, False)
    return {"img": (f"Поздравление {whom}", slug, theme), "title": f"💌 Поздравление дня — {whom}", "text": t, "more": f"Ещё {pz(len(data['greetings']))} {whom} — на сайте:", "url": link(f"/{slug}/"), "button": f"Все поздравления {whom}"}

def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
def as_telegram(p): return f"<b>{esc(p['title'])}</b>\n\n{esc(p['text'])}\n\n{esc(p['more'])}\n{p['url']}"
def as_plain(p): return f"{p['title']}\n\n{p['text']}\n\n{p['more']}\n{p['url'].replace('utm_source=telegram', 'utm_source=vk')}"

def send_photo(token, chat, p, day):
    """пост картинкой; если подпись длиннее 1024 знаков (лимит Telegram), в подписи остаются только заголовок и ссылка"""
    import io, uuid, postcard
    title, sticker, theme = p["img"]
    buf = io.BytesIO(); postcard.render(title, p["text"], sticker, theme, seed=day.toordinal()).save(buf, "JPEG", quality=90)
    cap = as_telegram(p)
    if len(cap) > 1024: cap = f"<b>{esc(p['title'])}</b>\n\n{esc(p['more'])}\n{p['url']}"
    fields = {"chat_id": chat, "caption": cap, "parse_mode": "HTML",
              "reply_markup": json.dumps({"inline_keyboard": [[{"text": p["button"], "url": p["url"]}]]}, ensure_ascii=False)}
    b = uuid.uuid4().hex; body = b""
    for k, v in fields.items():
        body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    body += f'--{b}\r\nContent-Disposition: form-data; name="photo"; filename="post.jpg"\r\nContent-Type: image/jpeg\r\n\r\n'.encode() + buf.getvalue() + f"\r\n--{b}--\r\n".encode()
    req = urllib.request.Request(f"https://api.telegram.org/bot{token}/sendPhoto", data=body,
                                 headers={"Content-Type": "multipart/form-data; boundary=" + b, "User-Agent": "autopost/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e: return json.loads(e.read() or b"{}")

def call(url, data):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode(), headers={"User-Agent": "autopost/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r: return json.loads(r.read())

def vk(conf, method, key="vk_token", **d):
    d.update(access_token=conf[key], v="5.199")
    return call("https://api.vk.com/method/" + method, d)

def vk_post(conf, p, day, publish_date=None):
    """пост в сообщество ВК с картинкой-открыткой.
    Фото на стену может загрузить только ключ пользователя-админа (vk_user_token, тот же, что в проектах КХЛ и
    «Доброе утро»: права wall, photos, groups, offline). Ключ сообщества (vk_token) фото для стены не загружает,
    поэтому он — запасной путь: пост текстом. Сервер загрузки ВК иногда отвечает 500 или пустым photo — до 5 попыток;
    ошибка 9 (Flood control, ограничение аккаунта) — сразу текстом, без повторов."""
    import io, uuid, postcard
    gid = conf["vk_group_id"]
    att = ""
    if conf.get("vk_user_token"):
        title, sticker, theme = p["img"]
        buf = io.BytesIO(); postcard.render(title, p["text"], sticker, theme, seed=day.toordinal()).save(buf, "JPEG", quality=90)
        for attempt in range(5):
            try:
                r = vk(conf, "photos.getWallUploadServer", "vk_user_token", group_id=gid)
                if r.get("error", {}).get("error_code") == 9: print("ВК: ключ пользователя ограничен (Flood control)"); break
                b = uuid.uuid4().hex
                body = (f'--{b}\r\nContent-Disposition: form-data; name="photo"; filename="post.jpg"\r\nContent-Type: image/jpeg\r\n\r\n'.encode()
                        + buf.getvalue() + f"\r\n--{b}--\r\n".encode())
                req = urllib.request.Request(r["response"]["upload_url"], data=body, headers={"Content-Type": "multipart/form-data; boundary=" + b, "User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=60) as resp: u = json.loads(resp.read())
                if not u.get("photo") or u["photo"] == "[]": raise ValueError("пустой ответ сервера загрузки")
                ph = vk(conf, "photos.saveWallPhoto", "vk_user_token", group_id=gid, photo=u["photo"], server=u["server"], hash=u["hash"])["response"][0]
                att = f"photo{ph['owner_id']}_{ph['id']}"
                break
            except Exception as e:
                print("ВК: картинка не загрузилась, попытка", attempt + 1, e); time.sleep(5)
    d = {"owner_id": "-" + gid, "from_group": 1, "message": as_plain(p)}
    if att: d["attachments"] = att
    if publish_date: d["publish_date"] = publish_date
    r = vk(conf, "wall.post", "vk_user_token" if att else "vk_token", **d)
    if "response" not in r and att:          # ключ пользователя не смог опубликовать — публикуем текстом от сообщества
        print("ВК: с фото не вышло:", r.get("error", r)); d.pop("attachments")
        r = vk(conf, "wall.post", **d)
    return r

def main():
    args = sys.argv[1:]
    day = datetime.date.fromisoformat(args[args.index("--date") + 1]) if "--date" in args else (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=3)).date()   # по Москве
    st = state()
    p = make_post(day, st)
    print(as_telegram(p).replace("<b>", "").replace("</b>", ""))
    if "--dry-run" in args:
        if "--image" in args:
            import postcard; out = os.path.join(DOCS, "pozdrav-post-preview.jpg")
            postcard.render(*p["img"][:1], p["text"], *p["img"][1:], out=out, seed=day.toordinal()); print("\nКартинка:", out)
        return
    if st["posted"].get(day.isoformat()) and "--force" not in args:
        print("\nНа эту дату уже публиковали. Чтобы опубликовать ещё раз, добавьте --force."); return
    if os.environ.get("TELEGRAM_TOKEN"):     # GitHub Actions: ключи из Secrets
        conf = {k: os.environ.get(e, "") for k, e in (("telegram_token", "TELEGRAM_TOKEN"), ("telegram_chat", "TELEGRAM_CHAT"),
                ("vk_token", "VK_TOKEN"), ("vk_group_id", "VK_GROUP_ID"), ("vk_user_token", "VK_USER_TOKEN"))}
        conf = {k: v for k, v in conf.items() if v}
    else:
        if not os.path.exists(CONF):
            sys.exit(f"\nНет файла настроек {CONF}. Создайте его по образцу из начала этого скрипта.")
        conf = dict(l.strip().split("=", 1) for l in open(CONF, encoding="utf-8") if "=" in l and not l.startswith("#"))
    ok = False
    if conf.get("telegram_token") and conf.get("telegram_chat"):
        r = send_photo(conf["telegram_token"], conf["telegram_chat"], p, day)
        if not r.get("ok"):
            print("\nКартинкой не вышло, отправляю текстом:", r.get("description", r))
            r = call(f"https://api.telegram.org/bot{conf['telegram_token']}/sendMessage", {
            "chat_id": conf["telegram_chat"], "text": as_telegram(p), "parse_mode": "HTML",
            "reply_markup": json.dumps({"inline_keyboard": [[{"text": p["button"], "url": p["url"]}]]}, ensure_ascii=False)})
        print("\nTelegram:", "опубликовано" if r.get("ok") else r); ok = ok or r.get("ok")
    if conf.get("vk_token") and conf.get("vk_group_id"):
        r = vk_post(conf, p, day)
        print("ВКонтакте:", "опубликовано" if "response" in r else r.get("error", r)); ok = ok or "response" in r
    if ok:
        st["used"] = (st["used"] + [h(p["text"])])[-400:]
        st["posted"][day.isoformat()] = p["title"]
        json.dump(st, open(STATE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
