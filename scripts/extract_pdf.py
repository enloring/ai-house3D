import fitz

PDF = r"C:\Users\enloring\AppData\Local\Temp\codebuddy-dropped-files\3c866633-d47b-47e5-98dc-7f1f1538a4d6\t20V2.pdf"
OUT = r"e:\c\ai-house3D\.pdf-preview"
import os
os.makedirs(OUT, exist_ok=True)

doc = fitz.open(PDF)
for i in [2, 3, 4, 6, 7, 8, 9]:
    page = doc[i - 1]
    pix = page.get_pixmap(matrix=fitz.Matrix(2.4, 2.4), alpha=False)
    pix.save(f"{OUT}/page-{i}.png")

KEYS = ["壁炉", "炉", "中岛", "岛", "灶", "柴", "书", "柜", "鞋", "凳", "粗", "加工",
        "办公", "影", "封闭", "阳台", "景", "台", "厨房", "餐厅", "客厅", "堂", "卧",
        "卫", "浴", "楼", "梯", "储", "衣", "帽", "棋", "牌", "书", "房", "院", "井",
        "花", "池", "柴火", "火", "吧", "健身", "活", "动", "室", "茶", "起", "居"]

for i in [2, 3, 4]:
    page = doc[i - 1]
    print(f"\n===== PAGE {i} (w={page.rect.width:.0f}, h={page.rect.height:.0f}) =====")
    words = page.get_text("words")
    seen = set()
    for w in words:
        text = w[4]
        for k in KEYS:
            if k in text and text not in seen:
                seen.add(text)
                # x0,y0,x1,y1 in pt
                print(f"  {text:8s} x=({w[0]:6.0f},{w[2]:6.0f}) y=({w[1]:6.0f},{w[3]:6.0f})")
