import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import os

W, H = 1920, 1080

def create_gradient(c1, c2, w=W, h=H, angle=0):
    base = np.zeros((h, w, 3), dtype=np.float32)
    for y in range(h):
        alpha = y / h
        base[y, :] = [c1[i] * (1 - alpha) + c2[i] * alpha for i in range(3)]
    return Image.fromarray(np.uint8(base))

def add_golden_glow(img, center=(960, 540), radius=600, intensity=0.4):
    w, h = img.size
    glow = np.zeros((h, w, 3), dtype=np.float32)
    cx, cy = center
    y, x = np.ogrid[:h, :w]
    dist = np.sqrt((x - cx)**2 + (y - cy)**2)
    mask = np.clip(1 - dist / radius, 0, 1) ** 1.8
    glow[:, :, 0] = mask * 255 * intensity * 0.4  # B
    glow[:, :, 1] = mask * 255 * intensity * 0.8  # G
    glow[:, :, 2] = mask * 255 * intensity * 1.0  # R (warm golden)
    
    img_np = np.array(img, dtype=np.float32)
    out = np.clip(img_np + glow, 0, 255).astype(np.uint8)
    return Image.fromarray(out)

def add_bokeh(img, count=25, seed=42):
    np.random.seed(seed)
    w, h = img.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    
    for _ in range(count):
        bx = np.random.randint(0, w)
        by = np.random.randint(0, h)
        br = np.random.randint(30, 120)
        alpha = int(np.random.randint(30, 90))
        colors = [
            (255, 230, 150, alpha),
            (255, 200, 120, alpha),
            (255, 180, 180, alpha),
            (255, 240, 200, alpha)
        ]
        color = colors[np.random.randint(len(colors))]
        draw.ellipse([bx - br, by - br, bx + br, by + br], fill=color)
    
    overlay = overlay.filter(ImageFilter.GaussianBlur(15))
    img.paste(overlay, (0, 0), overlay)
    return img

def fit_crop(img, tw, th):
    sw, sh = img.size
    scale = max(tw / sw, th / sh)
    nw, nh = int(sw * scale), int(sh * scale)
    img_res = img.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - tw) // 2
    top = (nh - th) // 2
    return img_res.crop((left, top, left + tw, top + th))

# Load reference photos
girl_raw = Image.open("public/rathinamo/ref_girl.jpg").convert("RGB")
boy_raw = Image.open("public/rathinamo/ref_boy.jpg").convert("RGB")
scene1_raw = Image.open("public/rathinamo/scene1.jpg").convert("RGB")
scene2_raw = Image.open("public/rathinamo/scene2.jpg").convert("RGB")

print("Processing Scene 4: A Second Chance (Boy looking at her photo with hope)...")
# Scene 4: Boy looking at Polaroid photo of girl in morning sunlit room
bg4 = fit_crop(scene2_raw, W, H).filter(ImageFilter.GaussianBlur(30))
enh4 = ImageEnhance.Color(bg4).enhance(1.2)
enh4 = ImageEnhance.Brightness(enh4).enhance(0.95)

# Boy on left side
boy_crop = fit_crop(boy_raw, 580, 780)
# Create soft vignette mask for boy
mask_b = Image.new("L", (580, 780), 0)
draw_b = ImageDraw.Draw(mask_b)
draw_b.rounded_rectangle([20, 20, 560, 760], radius=80, fill=255)
mask_b = mask_b.filter(ImageFilter.GaussianBlur(25))

# Girl polaroid on right side
polaroid = Image.new("RGBA", (440, 540), (255, 252, 245, 245))
girl_thumb = fit_crop(girl_raw, 380, 420)
polaroid.paste(girl_thumb, (30, 30))
draw_p = ImageDraw.Draw(polaroid)
# Add small handwritten heart
draw_p.text((190, 470), "Always ❤️", fill=(180, 60, 70))
polaroid = polaroid.rotate(-8, resample=Image.Resampling.BICUBIC, expand=True)

enh4.paste(boy_crop, (180, 160), mask_b)
enh4.paste(polaroid, (1150, 260), polaroid)
enh4 = add_golden_glow(enh4, center=(1300, 400), radius=500, intensity=0.35)
enh4 = add_bokeh(enh4, count=20, seed=104)
enh4.save("public/rathinamo/scene4.jpg", quality=95)

print("Processing Scene 5: College Reunion Eye Contact...")
# Scene 5: Lush green campus, blooming garden, boy on right, girl on left, eyes meeting across flowers
bg5 = fit_crop(scene2_raw, W, H).filter(ImageFilter.GaussianBlur(22))
bg5 = add_golden_glow(bg5, center=(960, 400), radius=700, intensity=0.4)

# Girl on left turning around
girl_card = fit_crop(girl_raw, 520, 720)
mask_g = Image.new("L", (520, 720), 0)
ImageDraw.Draw(mask_g).rounded_rectangle([15, 15, 505, 705], radius=60, fill=255)
mask_g = mask_g.filter(ImageFilter.GaussianBlur(20))

# Boy on right smiling
boy_card = fit_crop(boy_raw, 520, 720)
mask_bc = Image.new("L", (520, 720), 0)
ImageDraw.Draw(mask_bc).rounded_rectangle([15, 15, 505, 705], radius=60, fill=255)
mask_bc = mask_bc.filter(ImageFilter.GaussianBlur(20))

# Soft card backings
card_bg_g = Image.new("RGBA", (550, 750), (255, 255, 255, 70))
card_bg_b = Image.new("RGBA", (550, 750), (255, 255, 255, 70))

bg5.paste(girl_card, (220, 180), mask_g)
bg5.paste(boy_card, (1180, 180), mask_bc)

# Center heart / romantic connection glow
bg5 = add_golden_glow(bg5, center=(960, 500), radius=400, intensity=0.5)
bg5 = add_bokeh(bg5, count=30, seed=105)
bg5.save("public/rathinamo/scene5.jpg", quality=95)

print("Processing Scene 6: Reconnecting in the Garden...")
# Scene 6: Walking and talking in the sunlit garden
bg6 = fit_crop(scene1_raw, W, H).filter(ImageFilter.GaussianBlur(16))
bg6 = ImageEnhance.Color(bg6).enhance(1.25)
bg6 = ImageEnhance.Brightness(bg6).enhance(1.05)

# Couple close together in garden
couple_card = Image.new("RGBA", (900, 720), (255, 255, 255, 0))
g_half = fit_crop(girl_raw, 440, 680)
b_half = fit_crop(boy_raw, 440, 680)
couple_card.paste(g_half, (40, 20))
couple_card.paste(b_half, (440, 20))

mask_c = Image.new("L", (900, 720), 0)
ImageDraw.Draw(mask_c).rounded_rectangle([30, 20, 870, 700], radius=80, fill=255)
mask_c = mask_c.filter(ImageFilter.GaussianBlur(25))

bg6.paste(couple_card, (510, 180), mask_c)
bg6 = add_golden_glow(bg6, center=(960, 450), radius=600, intensity=0.45)
bg6 = add_bokeh(bg6, count=35, seed=106)
bg6.save("public/rathinamo/scene6.jpg", quality=95)

print("Processing Scene 7: Peak Romance Chemistry (Moogamellam Kotti Theera)...")
# Scene 7: Warm golden sunset, intimate close-up, golden flares, dreamy light
bg7 = create_gradient((255, 200, 120), (255, 140, 100), W, H)
bg7_photo = fit_crop(scene1_raw, W, H)
bg7 = Image.blend(bg7, bg7_photo, 0.45).filter(ImageFilter.GaussianBlur(10))

# Beautiful close-up portraits side by side with soft overlap
g_close = fit_crop(girl_raw, 560, 800)
b_close = fit_crop(boy_raw, 560, 800)

mask_g7 = Image.new("L", (560, 800), 0)
ImageDraw.Draw(mask_g7).rounded_rectangle([20, 20, 540, 780], radius=100, fill=255)
mask_g7 = mask_g7.filter(ImageFilter.GaussianBlur(30))

mask_b7 = Image.new("L", (560, 800), 0)
ImageDraw.Draw(mask_b7).rounded_rectangle([20, 20, 540, 780], radius=100, fill=255)
mask_b7 = mask_b7.filter(ImageFilter.GaussianBlur(30))

bg7.paste(g_close, (360, 140), mask_g7)
bg7.paste(b_close, (1000, 140), mask_b7)

# Intense romantic golden light leaks & heart bokeh
bg7 = add_golden_glow(bg7, center=(960, 450), radius=550, intensity=0.6)
bg7 = add_golden_glow(bg7, center=(400, 250), radius=400, intensity=0.4)
bg7 = add_bokeh(bg7, count=45, seed=107)
bg7.save("public/rathinamo/scene7.jpg", quality=95)

print("Processing Scene 8: The Perfect Sunset Ending & Embrace...")
# Scene 8: Breathtaking golden orange sunset reunion
bg8 = fit_crop(scene1_raw, W, H)
bg8 = ImageEnhance.Color(bg8).enhance(1.4)
bg8 = ImageEnhance.Contrast(bg8).enhance(1.15)
bg8 = add_golden_glow(bg8, center=(960, 350), radius=800, intensity=0.7)

# Silhouette / warm embrace overlay
reunion_box = Image.new("RGBA", (780, 680), (255, 255, 255, 0))
g_hug = fit_crop(girl_raw, 380, 640)
b_hug = fit_crop(boy_raw, 380, 640)
reunion_box.paste(g_hug, (30, 20))
reunion_box.paste(b_hug, (370, 20))

mask_hug = Image.new("L", (780, 680), 0)
ImageDraw.Draw(mask_hug).rounded_rectangle([20, 20, 760, 660], radius=90, fill=255)
mask_hug = mask_hug.filter(ImageFilter.GaussianBlur(30))

bg8.paste(reunion_box, (570, 200), mask_hug)
bg8 = add_golden_glow(bg8, center=(960, 400), radius=650, intensity=0.55)
bg8 = add_bokeh(bg8, count=40, seed=108)
bg8.save("public/rathinamo/scene8.jpg", quality=95)

# Also copy all 8 scenes to C:/Rathinamo-Music-Video/public/images/
out_dir = "C:/Rathinamo-Music-Video/public/images"
os.makedirs(out_dir, exist_ok=True)
for i in range(1, 9):
    src = f"public/rathinamo/scene{i}.jpg"
    dst = os.path.join(out_dir, f"scene{i}.jpg")
    Image.open(src).save(dst, quality=95)
    print(f"Saved {dst}")

print("All 8 scenes generated and mirrored successfully!")
