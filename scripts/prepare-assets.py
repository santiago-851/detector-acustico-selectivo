"""Prepara copias web; conserva intactas las fotografías y los PDF de docs/."""

from pathlib import Path
import hashlib
import shutil

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "public" / "media"
DOCUMENTS = ROOT / "public" / "documents"
MEDIA.mkdir(parents=True, exist_ok=True)
DOCUMENTS.mkdir(parents=True, exist_ok=True)

for source in sorted((ROOT / "docs" / "photos").glob("*.png")):
    before = hashlib.sha256(source.read_bytes()).hexdigest()
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        # Las vistas verticales contienen el montaje girado; se orientan sin recortar.
        if image.height > image.width:
            image = image.transpose(Image.Transpose.ROTATE_90)
        for width in (640, 1280):
            resized = image.copy()
            resized.thumbnail((width, width), Image.Resampling.LANCZOS)
            target = MEDIA / f"{source.stem}-{width}.webp"
            resized.save(target, "WEBP", quality=84, method=6)
    assert hashlib.sha256(source.read_bytes()).hexdigest() == before
    print(f"{source.name}: copias WebP creadas; original intacto")

for source, name in (
    (ROOT / "docs/theory/Detector_acustico_selectivo_Taller_IV.pdf", "diseno-detector.pdf"),
    (ROOT / "docs/schematics/Detector_Taller_IV.pdf", "esquema-electronico.pdf"),
):
    shutil.copyfile(source, DOCUMENTS / name)
    print(f"{name}: copia del PDF original")
