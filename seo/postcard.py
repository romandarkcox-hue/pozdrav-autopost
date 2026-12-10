"""Картинка для поста в канале: 1080×1350, в стиле сайта (Nunito, 3D-иллюстрации из assets/img).
  python seo/postcard.py  — нарисовать пример в Документы\\pozdrav-postcard-test.jpg"""
import os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
FONT = os.path.join(HERE, "fonts", "Nunito.ttf")
W, H = 1080, 1350
THEMES = {  # верх фона, низ фона, цвет заголовка, цвета конфетти
    "pink":  ((255, 236, 241), (255, 214, 226), (226, 54, 106), [(255, 196, 61), (102, 191, 255), (226, 54, 106), (255, 150, 180)]),
    "ny":    ((226, 240, 255), (196, 222, 255), (22, 63, 115), [(255, 255, 255), (102, 191, 255), (255, 196, 61), (226, 54, 106)]),
    "lilac": ((245, 238, 255), (229, 216, 255), (112, 64, 170), [(255, 196, 61), (102, 191, 255), (226, 54, 106), (190, 160, 240)]),
    "peach": ((255, 244, 230), (255, 222, 200), (214, 80, 60), [(255, 196, 61), (102, 191, 255), (226, 54, 106), (255, 170, 120)]),
}

def font(size, weight):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([weight])
    return f

def wrap(draw, text, f, width):
    lines = []
    for para in text.split("\n"):
        cur = ""
        for w in para.split(" "):
            t = (cur + " " + w).strip()
            if draw.textlength(t, font=f) <= width or not cur: cur = t
            else: lines.append(cur); cur = w
        lines.append(cur)
    return lines

def render(title, text, sticker="gift", theme="pink", out=None, seed=0):
    title, text = (x.replace(" — ", "\u00a0— ") for x in (title, text))   # тире не переносится в начало строки
    top, bottom, accent, dots = THEMES.get(theme, THEMES["pink"])
    rnd = random.Random(seed)
    # фон — вертикальный градиент
    bg = Image.new("RGB", (1, 256))
    for y in range(256):
        k = y / 255; bg.putpixel((0, y), tuple(int(top[i] + (bottom[i] - top[i]) * k) for i in range(3)))
    im = bg.resize((W, H)).convert("RGBA")
    d = ImageDraw.Draw(im)
    # конфетти по краям
    for _ in range(46):
        x, y = rnd.randint(0, W), rnd.randint(0, H)
        if 120 < x < W - 120 and 380 < y < H - 160: continue
        r = rnd.randint(6, 13); c = rnd.choice(dots) + (200,)
        if rnd.random() < .5: d.ellipse((x - r, y - r, x + r, y + r), fill=c)
        else: d.rounded_rectangle((x - r, y - r // 2, x + r, y + r // 2), radius=r // 2, fill=c)
    # иллюстрация
    sp = os.path.join(SRC, "assets", "img", sticker + ".png")
    if not os.path.exists(sp): sp = os.path.join(SRC, "assets", "img", "gift.png")
    st = Image.open(sp).convert("RGBA").resize((330, 330), Image.LANCZOS)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).ellipse((W // 2 - 120, 352, W // 2 + 120, 384), fill=(120, 40, 60, 60))
    im = Image.alpha_composite(im, shadow.filter(ImageFilter.GaussianBlur(12)))
    im.alpha_composite(st, (W // 2 - 165, 40))
    d = ImageDraw.Draw(im)
    # заголовок
    y = 392
    for size in (70, 62, 54, 48):
        ft = font(size, 900); tl = wrap(d, title, ft, W - 140)
        if len(tl) <= 2: break
    if len(tl) == 2:   # ровные строки: не оставляем одно короткое слово внизу
        w = title.split(" ")
        tl = min(([" ".join(w[:i]), " ".join(w[i:])] for i in range(1, len(w))), key=lambda x: max(d.textlength(t, font=ft) for t in x))
    for line in tl:
        d.text((W // 2, y), line, font=ft, fill=accent, anchor="ma"); y += int(size * 1.15)
    # карточка с текстом: подбираем размер шрифта, чтобы влез
    card_top, card_bottom, pad = y + 26, H - 130, 56
    for size in (60, 55, 50, 46, 42, 38, 35, 32, 29, 26):
        fb = font(size, 700); lines = wrap(d, text, fb, W - 120 - 2 * pad); lh = int(size * 1.42)
        if len(lines) * lh <= card_bottom - card_top - 2 * pad: break
    block = len(lines) * lh
    ch = block + 2 * pad
    cy = card_top + max(0, (card_bottom - card_top - ch) // 2)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((70, cy + 14, W - 70, cy + ch + 14), radius=44, fill=(160, 60, 90, 45))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(18)))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((60, cy, W - 60, cy + ch), radius=44, fill=(255, 255, 255, 245))
    ty = cy + pad
    for line in lines:
        d.text((W // 2, ty), line, font=fb, fill=(43, 20, 24), anchor="ma"); ty += lh
    # подпись сайта
    fs = font(34, 800)
    label = "pozdrav-tut.ru"
    tw = d.textlength(label, font=fs)
    d.rounded_rectangle((W // 2 - tw / 2 - 30, H - 98, W // 2 + tw / 2 + 30, H - 40), radius=29, fill=accent)
    d.text((W // 2, H - 69), label, font=fs, fill=(255, 255, 255), anchor="mm")
    img = im.convert("RGB")
    if out: img.save(out, quality=90)
    return img

if __name__ == "__main__":
    docs = os.path.dirname(SRC)
    render("С Днём Конституции!", "С Днём Конституции! Желаем мира, стабильности и уверенности в завтрашнем дне. Пусть права каждого будут защищены, а в стране царят закон и порядок.",
           "prazdniki", "pink", os.path.join(docs, "pozdrav-postcard-test.jpg"))
    print("ok")
