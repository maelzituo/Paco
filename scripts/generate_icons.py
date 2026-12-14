#!/usr/bin/env python3
"""Gera os ícones PNG do Paco a partir de icon.svg.

Roda no GitHub Actions (ver .github/workflows/generate-icons.yml), porque
arquivos binários não sobem pela conexão de texto do repositório.
Gera icon-192.png, icon-512.png e icon-maskable-512.png na raiz.
"""
import io
from pathlib import Path

import cairosvg
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SVG = ROOT / "icon.svg"
GREEN = (88, 204, 2, 255)  # #58cc02, fundo do Paco


def render(size: int) -> Image.Image:
    png = cairosvg.svg2png(
        url=str(SVG), output_width=size, output_height=size
    )
    return Image.open(io.BytesIO(png)).convert("RGBA")


def main() -> None:
    render(192).save(ROOT / "icon-192.png")
    render(512).save(ROOT / "icon-512.png")

    # Maskable: arte a 80% centrada sobre fundo verde cheio,
    # pra nada importante ficar fora da zona segura do Android.
    inner = render(410)
    canvas = Image.new("RGBA", (512, 512), GREEN)
    canvas.alpha_composite(inner, ((512 - 410) // 2, (512 - 410) // 2))
    canvas.save(ROOT / "icon-maskable-512.png")

    print("Ícones gerados: icon-192.png, icon-512.png, icon-maskable-512.png")


if __name__ == "__main__":
    main()
