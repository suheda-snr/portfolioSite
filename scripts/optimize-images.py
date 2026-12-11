"""Convert source screenshots to resized WebP files for the site.

Usage:  python scripts/optimize-images.py <source-folder>

For every <name>.png/.jpg in the source folder, writes
  src/assets/projects/<name>-640.webp and <name>-1200.webp
and records each image's size in src/assets/projects/manifest.json
(used for width/height attributes, which prevent layout shift).
profilePic.png becomes src/assets/avatar-320.webp and avatar-500.webp.

Requires Pillow (pip install pillow). Run it again whenever you add a screenshot.
"""
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "assets" / "projects"
WIDTHS = (640, 1200)


def save_webp(img: Image.Image, width: int, dest: Path) -> tuple[int, int]:
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    img.save(dest, "WEBP", quality=80, method=6)
    return img.size


def main(src: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT / "manifest.json"
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
    for f in sorted(src.iterdir()):
        if f.suffix.lower() not in (".png", ".jpg", ".jpeg", ".webp"):
            continue
        img = Image.open(f)
        img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
        if f.stem == "profilePic":
            for w in (320, 500):
                save_webp(img, w, ROOT / "src" / "assets" / f"avatar-{w}.webp")
            continue
        if f.stem == "logo":
            continue
        for w in WIDTHS:
            size = save_webp(img, w, OUT / f"{f.stem}-{w}.webp")
        manifest[f.stem] = {"width": size[0], "height": size[1]}
        print(f"{f.name}: {img.width}x{img.height} -> {size[0]}x{size[1]}")
    manifest_path.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
