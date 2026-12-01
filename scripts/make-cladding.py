from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SOURCE = r"C:\Users\enloring\AppData\Local\CodeBuddyExtension\Data\b804c9a1-258c-4de2-bf64-eaacd75f57a0\CodeBuddyIDE\b804c9a1-258c-4de2-bf64-eaacd75f57a0\history\7fd8f6be7ad809bbfb1aac40d4cc1275\8a5a12967c87431287190d5b28058338\assets\f1c6d4d715c495ca7c5fc683ad069f9.b7458001c5.jpg"
OUTPUT = Path(r"e:\c\ai-house3D\public\textures\cladding")
MODELS = [["28501", "28521"], ["28504", "28524"], ["28505", "28525"], ["28506", "28526"], ["28507", "28527"]]
Y_RANGES = [(204, 229), (382, 407), (558, 583), (736, 761), (916, 942)]
X_RANGES = [(25, 520), (540, 1035)]

source = Image.open(SOURCE)
OUTPUT.mkdir(parents=True, exist_ok=True)
for row, pair in enumerate(MODELS):
    for column, name in enumerate(pair):
        x1, x2 = X_RANGES[column]
        y1, y2 = Y_RANGES[row]
        tile = source.crop((x1, y1, x2, y2)).resize((570, 150), Image.Resampling.LANCZOS)
        tile.save(OUTPUT / f"{name}_color.jpg", quality=94)
        gray = np.asarray(tile.convert("L").filter(ImageFilter.GaussianBlur(1.2)), dtype=float) / 255
        dy, dx = np.gradient(gray)
        normal = np.stack((-dx * 3, -dy * 3, np.ones_like(dx)), axis=-1)
        normal /= np.linalg.norm(normal, axis=-1, keepdims=True)
        Image.fromarray(((normal * 0.5 + 0.5) * 255).astype("uint8")).save(OUTPUT / f"{name}_normal.jpg", quality=92)
        roughness = np.clip(225 - gray * 55, 150, 225).astype("uint8")
        Image.fromarray(roughness).save(OUTPUT / f"{name}_roughness.jpg", quality=90)
print(f"Created {len(list(OUTPUT.glob('*_color.jpg')))} cladding PBR sets")
