"""Transforma foto em recorte de jornal (preto e branco, retícula, borda rasgada) ou refaz as texturas.
Precisa de Python 3 com: pip install opencv-python numpy

python3 scripts/recortar.py foto ORIGINAL SAIDA.png [--area x0 y0 x1 y1] [--largura 1240] [--semente 7]
python3 scripts/recortar.py texturas          (grava em public/texturas)
"""
import argparse
from pathlib import Path

import cv2
import numpy as np

a = argparse.ArgumentParser()
a.add_argument("modo", choices=["foto", "texturas"])
a.add_argument("original", nargs="?")
a.add_argument("saida", nargs="?")
a.add_argument("--area", nargs=4, type=int, metavar=("X0", "Y0", "X1", "Y1"))
a.add_argument("--largura", type=int, default=1240)
a.add_argument("--semente", type=int, default=7, help="muda o desenho do rasgo")
a = a.parse_args()
r = np.random.default_rng(a.semente)


def ruido(h, w, s):
    n = r.random((max(2, h // s + 2), max(2, w // s + 2))).astype(np.float32)
    return cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)


def rasgo(h, w, margem=26, fibra=7):
    """Máscara do papel e da parte impressa. A diferença entre as duas é a borda branca do rasgo."""
    def lado(n):
        def onda(s, amp):
            x = np.arange(0, n + s, s)
            return np.interp(np.arange(n), x, r.normal(0, amp, len(x)))
        return onda(70, 6) + onda(18, 3) + onda(4, 1.2)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    t, b, e, d = lado(w), lado(w), lado(h), lado(h)
    dist = np.minimum.reduce([yy - (margem + t)[None, :], (h - margem + b)[None, :] - yy, xx - (margem + e)[:, None], (w - margem + d)[:, None] - xx])
    return np.clip(dist + 0.5, 0, 1), np.clip((dist - fibra * (0.4 + 1.4 * ruido(h, w, 22))) / 1.5, 0, 1)


def papel(h, w, base=(214, 226, 232)):  # BGR
    n = (ruido(h, w, 160) - 0.5) * 16 + (ruido(h, w, 9) - 0.5) * 7 + r.normal(0, 4.5, (h, w))
    return np.clip(np.array(base, np.float32)[None, None] + n[..., None], 0, 255)


def grava(caminho, bgr, alfa):
    Path(caminho).parent.mkdir(parents=True, exist_ok=True)
    png = np.dstack([np.clip(bgr, 0, 255), alfa * 255]).astype(np.uint8)
    ok, dados = cv2.imencode(".png", png)  # imencode aceita caminho com acento no Windows
    assert ok
    Path(caminho).write_bytes(dados.tobytes())
    print(caminho)


if a.modo == "foto":
    if not (a.original and a.saida):
        raise SystemExit("Informe a foto original e a saída .png")
    g = cv2.imdecode(np.fromfile(a.original, np.uint8), cv2.IMREAD_GRAYSCALE)
    if g is None:
        raise SystemExit(f"Não consegui abrir {a.original}")
    if a.area:
        x0, y0, x1, y1 = a.area
        g = g[y0:y1, x0:x1]
    w = a.largura
    h = int(w * g.shape[0] / g.shape[1])
    if g.shape[1] < w:
        print(f"Aviso: a área tem {g.shape[1]} px de largura e será ampliada para {w}.")
    g = cv2.resize(g, (w, h), interpolation=cv2.INTER_AREA if g.shape[1] > w else cv2.INTER_LANCZOS4)
    g = cv2.createCLAHE(2.2, (6, 6)).apply(g).astype(np.float32) / 255
    g = np.clip((g - 0.12) / 0.78, 0, 1)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    k, ang = 2 * np.pi / 5.2, np.pi / 4
    ret = 0.5 + 0.25 * (np.cos((xx * np.cos(ang) + yy * np.sin(ang)) * k) + np.cos((-xx * np.sin(ang) + yy * np.cos(ang)) * k))
    t = 0.62 * g + 0.38 * np.clip((g - ret) * 2.2 + 0.5, 0, 1)
    tinta = np.array((26, 26, 27), np.float32)
    img = tinta + (papel(h, w) - tinta) * t[..., None]
    alfa, miolo = rasgo(h, w)
    grava(a.saida, img * miolo[..., None] + papel(h, w, (232, 238, 241)) * (1 - miolo[..., None]), alfa)
else:
    d = Path("public/texturas")
    for nome, w, h in (("papel-manchete", 1240, 550), ("papel-a", 640, 430), ("papel-b", 640, 430)):
        alfa, miolo = rasgo(h, w)
        grava(d / f"{nome}.png", papel(h, w) * miolo[..., None] + papel(h, w, (238, 243, 245)) * (1 - miolo[..., None]), alfa)
    h, w = 700, 1400
    branco = np.full((h, w, 3), 255.0)
    grava(d / "giz.png", branco, np.clip((ruido(h, w, 3) * 0.6 + r.random((h, w)) * 0.55 - 0.36) * 3.2, 0, 1))
    fios = cv2.resize(r.random((h // 3 + 1, 30)).astype(np.float32), (w, h))
    grava(d / "canetao.png", branco, np.clip(0.80 + (ruido(h, w, 40) - 0.5) * 0.25 + (fios - 0.5) * 0.28, 0, 1))
    n = cv2.resize(np.clip(128 + r.normal(0, 30, (540, 960)), 0, 255), (1920, 1080))
    grava(d / "grao.png", np.repeat(n[..., None], 3, 2), np.ones((1080, 1920)))
