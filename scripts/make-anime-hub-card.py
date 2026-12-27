#!/usr/bin/env python3
"""アニメ聖地まとめ記事(shrine-anime-guide)のカード画像(1290x600)を作る。

作品が増えたら WORKS に1行足して実行するだけ。タイトルタイルは1つ、作品タイルは
残りのマス(列数は自動)に並べる。出力: public/images/cards/shrine-anime-guide-wide{,-en,-zh-tw}.webp
実行: python3 scripts/make-anime-hub-card.py
"""
import math, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CARDS = os.path.join(ROOT, 'public/images/cards') + '/'
SANS = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
SERIF = '/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc'
IDX = {'ja': 0, 'zh-tw': 3, 'en': 0}   # JP / TC / (latin)
W, H, G = 1290, 600, 10
BLUE, BLUE2 = (32, 100, 170), (45, 127, 201)

# 作品: (画像, {言語: (作品名, 場所)})。ここに足す。
WORKS = [
    ('kimetsu-kamado-sensoji.webp', {'ja': ('鬼滅の刃', '福岡・東京'), 'en': ('Demon Slayer', 'Fukuoka / Tokyo'), 'zh-tw': ('鬼滅之刃', '福岡／東京')}),
    ('kiminonawa-suwa-hida-2.webp', {'ja': ('君の名は。', '長野・岐阜・東京'), 'en': ('Your Name.', 'Nagano / Gifu / Tokyo'), 'zh-tw': ('你的名字。', '長野／岐阜／東京')}),
    ('oarai-isosaki-jinja-wide.webp', {'ja': ('ガールズ&パンツァー', '茨城'), 'en': ('Girls und Panzer', 'Ibaraki'), 'zh-tw': ('少女與戰車', '茨城')}),
    ('fruits-basket-nikko-toshogu.webp', {'ja': ('フルーツバスケット', '栃木'), 'en': ('Fruits Basket', 'Tochigi'), 'zh-tw': ('水果籃子', '栃木')}),
    ('tenki-no-ko-kisho-jinja-wide.webp', {'ja': ('天気の子', '東京'), 'en': ('Weathering With You', 'Tokyo'), 'zh-tw': ('天氣之子', '東京')}),
]
TITLE = {'ja': ('アニメ', '聖地'), 'en': ('ANIME', 'PILGRIMAGE'), 'zh-tw': ('動漫', '聖地巡禮')}


def font(path, size, lang='ja'):
    return ImageFont.truetype(path, size, index=IDX.get(lang, 0) if path == SANS else 0)


def rounded(im, r):
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, im.size[0] - 1, im.size[1] - 1), r, fill=255)
    o = im.convert('RGBA'); o.putalpha(m); return o


def cover(im, w, h, fx=.5, fy=.45):
    s = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    x = int((im.width - w) * fx); y = int((im.height - h) * fy)
    return im.crop((x, y, x + w, y + h))


def tile(src, name, pref, w, h, lang):
    im = Image.open(CARDS + src).convert('RGB')
    if src.startswith('fruits'):   # 縦長の絵はクリーム地に収める
        bg = Image.new('RGB', (w, h), (251, 247, 232)); pw = int(im.width * h / im.height)
        bg.paste(im.resize((pw, h), Image.LANCZOS), ((w - pw) // 2, 0)); t = bg
    else:
        t = cover(im, w, h)
    t = t.convert('RGBA'); bh = int(h * .22)
    t.alpha_composite(Image.new('RGBA', (w, bh), (255, 255, 255, 190)), (0, h - bh))
    d = ImageDraw.Draw(t)
    if lang == 'ja':
        fp = font(SANS, int(bh * .34), lang)
        fs = int(bh * .52); f = font(SANS, fs, lang); lim = w - d.textlength(pref, font=fp) - 52
        while d.textlength(name, font=f) > lim and fs > 14: fs -= 1; f = font(SANS, fs, lang)
        d.text((18, h - bh / 2), name, font=f, fill=BLUE, anchor='lm')
        d.text((w - 16, h - bh * .3), pref, font=fp, fill=BLUE2, anchor='rm')
    else:   # 作品名の下に場所を重ねて置く
        fs = int(bh * .46); f = font(SANS, fs, lang)
        while d.textlength(name, font=f) > w - 30 and fs > 14: fs -= 1; f = font(SANS, fs, lang)
        d.text((16, h - bh * .62), name, font=f, fill=BLUE, anchor='lm')
        d.text((16, h - bh * .22), pref, font=font(SANS, int(bh * .28), lang), fill=BLUE2, anchor='lm')
    return rounded(t, 18)


def petal_mask(n, L, ang):
    """桜の花びら1枚(先端に切れ込み)。中心から角度 ang の向きに長さ L。"""
    m = Image.new('L', (n, n), 0); d = ImageDraw.Draw(m); c = n / 2
    ca, sa = math.cos(ang), math.sin(ang)
    def P(x, y): return (c + (x * ca - y * sa) * L, c + (x * sa + y * ca) * L)
    r = .27
    d.polygon([P(0, 0), P(.30, .13), P(.55, .30), P(.72, .42), P(.72, -.42), P(.55, -.30), P(.30, -.13)], fill=255)
    for sgn in (1, -1):
        cx, cy = P(.73, sgn * .21)
        d.ellipse((cx - r * L, cy - r * L, cx + r * L, cy + r * L), fill=255)
    return m


def flower(sz):
    S = 3; n = sz * S; im = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    L = n * .46
    for k in range(5):
        ang = math.radians(-90 + 72 * k)
        pm = petal_mask(n, L, ang)
        outer = ImageChops_sub(pm.filter(ImageFilter.MaxFilter(6 * S + 1)), pm)          # 太い外側の線
        inner_src = pm.filter(ImageFilter.MinFilter(12 * S + 1))
        inner = ImageChops_sub(inner_src.filter(ImageFilter.MaxFilter(2 * S + 1)), inner_src)  # 細い内側の線
        for line, alpha in ((outer, 255), (inner, 200)):
            col = Image.new('RGBA', (n, n), (214, 170, 60, 255)); col.putalpha(line.point(lambda v, a=alpha: min(v, a)))
            im.alpha_composite(col)
    return im.resize((sz, sz), Image.LANCZOS)


def ImageChops_sub(a, b):
    from PIL import ImageChops
    return ImageChops.subtract(a, b)


def title_tile(w, h, lang):
    g = Image.new('RGB', (w, h)); gd = ImageDraw.Draw(g)
    for y in range(h):
        t = y / h; gd.line((0, y, w, y), fill=(int(238 - 14 * t), int(246 - 8 * t), 255))
    t = g.convert('RGBA'); d = ImageDraw.Draw(t)
    d.rounded_rectangle((2, 2, w - 3, h - 3), 22, outline=(255, 255, 255, 255), width=4)
    sz = int(min(w * .8, h * .86)); cy = h * .46
    t.alpha_composite(flower(sz), ((w - sz) // 2, int(cy - sz / 2)))
    small, big = TITLE[lang]
    if lang == 'ja':
        fa, fb = font(SANS, int(sz * .15), lang), font(SANS, int(sz * .27), lang); a_txt, b_txt = small, big
    else:   # en / zh-tw は大きい語が先
        fa, fb = font(SANS, int(sz * .23), lang), font(SANS, int(sz * (.12 if lang == 'en' else .15)), lang); a_txt, b_txt = small, big
    if lang == 'ja':
        d.text((w / 2, cy - sz * .11), a_txt, font=fa, fill=BLUE2, anchor='mm', stroke_width=5, stroke_fill=(236, 245, 255))
        d.text((w / 2, cy + sz * .07), b_txt, font=fb, fill=BLUE2, anchor='mm', stroke_width=5, stroke_fill=(236, 245, 255))
    else:
        d.text((w / 2, cy - sz * .08), a_txt, font=fa, fill=BLUE2, anchor='mm', stroke_width=5, stroke_fill=(236, 245, 255))
        d.text((w / 2, cy + sz * .12), b_txt, font=fb, fill=BLUE2, anchor='mm', stroke_width=5, stroke_fill=(236, 245, 255))
    d.text((w / 2, h - 22), 'Lucky Sun Shine', font=font(SERIF, 20), fill=(140, 180, 215), anchor='mm')
    return rounded(t, 22)


def build(lang):
    c = Image.new('RGBA', (W, H), (214, 234, 252, 255))
    cells_n = len(WORKS) + 1
    cols = 3 if cells_n <= 6 else 4
    rows = math.ceil(cells_n / cols)
    cw = (W - (cols + 1) * G) // cols; ch = (H - (rows + 1) * G) // rows
    for i in range(cells_n):
        x = G + (i % cols) * (cw + G); y = G + (i // cols) * (ch + G)
        if i == 0: c.alpha_composite(title_tile(cw, ch, lang), (x, y))
        else:
            src, names = WORKS[i - 1]; c.alpha_composite(tile(src, *names[lang], cw, ch, lang), (x, y))
    return c.convert('RGB')


if __name__ == '__main__':
    for lang, suffix in (('ja', ''), ('en', '-en'), ('zh-tw', '-zh-tw')):
        out = CARDS + f'shrine-anime-guide-wide{suffix}.webp'
        build(lang).save(out, 'WEBP', quality=86, method=6)
        print('wrote', out, os.path.getsize(out) // 1024, 'KB')
