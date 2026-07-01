"""Resize HFF assets to Instagram-ready sizes."""
from PIL import Image
from pathlib import Path

ROOT = Path(__file__).parent
OUT = ROOT / "instagram_ready"
OUT.mkdir(exist_ok=True)

BG = (10, 10, 10)  # --hff-black


def fit(src: Path, size: tuple[int, int], out_name: str) -> None:
    """Resize keeping aspect, pad with brand black if needed."""
    im = Image.open(src).convert("RGB")
    target_w, target_h = size
    src_ratio = im.width / im.height
    tgt_ratio = target_w / target_h

    if abs(src_ratio - tgt_ratio) < 0.001:
        resized = im.resize(size, Image.LANCZOS)
    else:
        # Contain inside target with brand background padding.
        if src_ratio > tgt_ratio:
            new_w = target_w
            new_h = round(target_w / src_ratio)
        else:
            new_h = target_h
            new_w = round(target_h * src_ratio)
        resized_inner = im.resize((new_w, new_h), Image.LANCZOS)
        resized = Image.new("RGB", size, BG)
        resized.paste(resized_inner, ((target_w - new_w) // 2, (target_h - new_h) // 2))

    out_path = OUT / out_name
    resized.save(out_path, "JPEG", quality=92, optimize=True)
    print(f"  {out_name}  ({im.size[0]}x{im.size[1]} -> {size[0]}x{size[1]})")


SQUARE = (1080, 1080)
PORTRAIT = (1080, 1350)
STORY = (1080, 1920)

print("Square feed posts (1080x1080):")
for n in range(1, 13):
    src = ROOT / "uploads" / f"{n}.png"
    if src.exists():
        fit(src, SQUARE, f"feed-square-{n:02d}.jpg")

print("\nPortrait feed posts (1080x1350):")
for name, label in [
    ("card-cover.png", "cover"),
    ("card-savers.png", "savers"),
    ("card-spenders.png", "spenders"),
    ("card-investors.png", "investors"),
]:
    src = ROOT / "assets" / name
    if src.exists():
        fit(src, PORTRAIT, f"feed-portrait-{label}.jpg")

print("\nLinkedIn cross-posts -> IG square (1080x1080):")
for name, label in [
    ("hff-2026-05-13-li-sole-vs-pty.png", "sole-vs-pty"),
    ("hff-2026-05-20-li-r430k.png", "r430k"),
]:
    src = ROOT / "uploads" / name
    if src.exists():
        fit(src, SQUARE, f"feed-square-{label}.jpg")

print("\nStory / Reel cover (1080x1920):")
src = ROOT / "uploads" / "hff-2026-05-28-ig-reel-thumb.png"
if src.exists():
    fit(src, STORY, "story-reel-thumb.jpg")

print(f"\nWrote {len(list(OUT.iterdir()))} files to {OUT}")
