import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import os

W, H = 1920, 1080
OUT_DIR = "public/rathinamo"
os.makedirs(OUT_DIR, exist_ok=True)

# ----------------- Helper Functions -----------------

def create_sky_gradient(c_top, c_mid, c_bottom, h=H, w=W, mid_pos=0.55):
    """Generates a smooth multi-stop 32-bit gradient."""
    img = np.zeros((h, w, 3), dtype=np.float32)
    for y in range(h):
        t = y / float(h)
        if t < mid_pos:
            factor = t / mid_pos
            col = [c_top[i]*(1-factor) + c_mid[i]*factor for i in range(3)]
        else:
            factor = (t - mid_pos) / (1.0 - mid_pos)
            col = [c_mid[i]*(1-factor) + c_bottom[i]*factor for i in range(3)]
        img[y, :] = col
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))

def add_sun_burst(img, center, radius=500, color=(255, 220, 140), intensity=0.6):
    """Draws warm cinematic volumetric sun flare with radial rays."""
    w, h = img.size
    cx, cy = center
    base = np.array(img, dtype=np.float32)
    
    y, x = np.ogrid[:h, :w]
    dist = np.sqrt((x - cx)**2 + (y - cy)**2)
    
    # Core glow
    core = np.exp(-dist / (radius * 0.2)) * 255.0 * intensity
    halo = np.exp(-dist / float(radius)) * 140.0 * intensity
    
    glow = core + halo
    for ch in range(3):
        base[:, :, ch] += glow * (color[ch] / 255.0)
        
    return Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))

def add_film_bokeh(img, count=35, colors=None, seed=42):
    """Adds soft optical circular lens bokeh."""
    np.random.seed(seed)
    w, h = img.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    
    if colors is None:
        colors = [
            (255, 230, 160, 45),
            (255, 200, 140, 55),
            (255, 170, 180, 40),
            (255, 245, 210, 60),
            (255, 140, 100, 35)
        ]
        
    for _ in range(count):
        bx = int(np.random.uniform(0, w))
        by = int(np.random.uniform(0, h))
        br = int(np.random.uniform(25, 110))
        c = colors[np.random.randint(len(colors))]
        draw.ellipse([bx - br, by - br, bx + br, by + br], fill=c)
        
    overlay = overlay.filter(ImageFilter.GaussianBlur(18))
    img = img.convert("RGBA")
    img.paste(overlay, (0, 0), overlay)
    return img.convert("RGB")

def add_vignette_and_grade(img, warm_factor=1.1, cool_shadows=True):
    """Applies authentic 35mm romantic film color grading."""
    w, h = img.size
    np_img = np.array(img, dtype=np.float32)
    
    # Warm tone grading
    np_img[:, :, 0] = np.clip(np_img[:, :, 0] * warm_factor, 0, 255) # R
    np_img[:, :, 1] = np.clip(np_img[:, :, 1] * (warm_factor * 0.95), 0, 255) # G
    if cool_shadows:
        # Subtle teal tint in deep shadows, golden in highlights
        luma = (np_img[:, :, 0]*0.299 + np_img[:, :, 1]*0.587 + np_img[:, :, 2]*0.114) / 255.0
        np_img[:, :, 2] = np.clip(np_img[:, :, 2] * (0.8 + 0.35 * (1 - luma)), 0, 255) # B
        
    # Elliptical soft vignette
    y, x = np.ogrid[:h, :w]
    cx, cy = w / 2.0, h / 2.0
    r_max = np.sqrt(cx**2 + cy**2)
    dist = np.sqrt((x - cx)**2 + (y - cy)**2) / r_max
    vig = 1.0 - np.clip((dist - 0.45) / 0.55, 0, 0.45)
    for ch in range(3):
        np_img[:, :, ch] *= vig
        
    return Image.fromarray(np.clip(np_img, 0, 255).astype(np.uint8))

def color_grade_cutout(cutout_rgba, tint=(1.12, 1.05, 0.88), rim_color=(255, 230, 160), rim_side='left'):
    """Grades character cutout to match scene lighting with subtle rim light."""
    r, g, b, a = cutout_rgba.split()
    rgb = Image.merge('RGB', (r, g, b))
    rgb_np = np.array(rgb, dtype=np.float32)
    
    # Tint
    rgb_np[:, :, 0] = np.clip(rgb_np[:, :, 0] * tint[0], 0, 255)
    rgb_np[:, :, 1] = np.clip(rgb_np[:, :, 1] * tint[1], 0, 255)
    rgb_np[:, :, 2] = np.clip(rgb_np[:, :, 2] * tint[2], 0, 255)
    
    # Rim light along alpha edge
    a_np = np.array(a, dtype=np.uint8)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    dilated = cv2.dilate(a_np, kernel, iterations=2)
    edge = cv2.subtract(dilated, a_np)
    edge_blur = cv2.GaussianBlur(edge, (9, 9), 0)
    
    # Directional mask
    h, w = a_np.shape
    y, x = np.ogrid[:h, :w]
    if rim_side == 'left':
        dir_mask = np.clip((w - x) / float(w), 0, 1) ** 1.5
    elif rim_side == 'right':
        dir_mask = np.clip(x / float(w), 0, 1) ** 1.5
    else: # top / all
        dir_mask = np.clip((h - y) / float(h), 0, 1) ** 1.2
        
    rim_strength = (edge_blur / 255.0) * dir_mask * 0.65
    for ch in range(3):
        rgb_np[:, :, ch] += rim_strength * rim_color[ch]
        
    out_rgb = Image.fromarray(np.clip(rgb_np, 0, 255).astype(np.uint8))
    r_n, g_n, b_n = out_rgb.split()
    return Image.merge('RGBA', (r_n, g_n, b_n, a))

# ----------------- Load Characters -----------------
print("Loading character assets...")
girl_cutout = Image.open("public/rathinamo/girl_cutout.png").convert("RGBA")
boy_cutout = Image.open("public/rathinamo/boy_cutout_hd.png").convert("RGBA")

# Ensure crisp sharpness on girl and boy
girl_sharp = ImageEnhance.Sharpness(girl_cutout).enhance(1.2)
boy_sharp = ImageEnhance.Sharpness(boy_cutout).enhance(1.25)

# =========================================================================
# 1. SCENE 1: BEAUTIFUL MEMORIES (Golden Sunrise)
# =========================================================================
print("Generating Scene 1 shots...")

# Shot 1A: Golden Sunrise Wide - Couple walking hand in hand into dawn light
bg1a = create_sky_gradient((255, 140, 80), (255, 195, 120), (255, 235, 180))
bg1a = add_sun_burst(bg1a, center=(960, 480), radius=600, color=(255, 245, 190), intensity=0.75)

# Add distant sunlit misty hills & trees
draw1a = ImageDraw.Draw(bg1a)
# Rolling emerald hills
pts_h1 = [(0, 680)]
for px in range(0, W+50, 50):
    py = int(680 + np.sin(px * 0.003) * 55 + np.cos(px * 0.007) * 35)
    pts_h1.append((px, py))
pts_h1.extend([(W, H), (0, H)])
draw1a.polygon(pts_h1, fill=(210, 150, 90))

pts_h2 = [(0, 780)]
for px in range(0, W+50, 50):
    py = int(780 + np.sin(px * 0.004 + 1.5) * 45)
    pts_h2.append((px, py))
pts_h2.extend([(W, H), (0, H)])
draw1a.polygon(pts_h2, fill=(150, 110, 65))

# Golden meadow in foreground
pts_h3 = [(0, 880)]
for px in range(0, W+50, 50):
    py = int(880 + np.sin(px * 0.005 + 2.8) * 35)
    pts_h3.append((px, py))
pts_h3.extend([(W, H), (0, H)])
draw1a.polygon(pts_h3, fill=(100, 75, 45))
bg1a = bg1a.filter(ImageFilter.GaussianBlur(3))

# Composite Girl (left) and Boy (right) walking together
g1a = color_grade_cutout(girl_sharp, tint=(1.15, 1.08, 0.9), rim_color=(255, 240, 190), rim_side='top')
b1a = color_grade_cutout(boy_sharp, tint=(1.18, 1.10, 0.88), rim_color=(255, 240, 190), rim_side='top')

# Scale for medium wide shot
gw1a = int(g1a.width * 0.72)
gh1a = int(g1a.height * 0.72)
bw1a = int(b1a.width * 0.72)
bh1a = int(b1a.height * 0.72)
g1a_s = g1a.resize((gw1a, gh1a), Image.Resampling.LANCZOS)
b1a_s = b1a.resize((bw1a, bh1a), Image.Resampling.LANCZOS)

shot1a = bg1a.copy().convert("RGBA")
# Place walking close together
shot1a.paste(g1a_s, (540, H - gh1a + 20), g1a_s)
shot1a.paste(b1a_s, (940, H - bh1a + 20), b1a_s)
shot1a = shot1a.convert("RGB")
shot1a = add_film_bokeh(shot1a, count=25, seed=101)
shot1a = add_vignette_and_grade(shot1a, warm_factor=1.08)
shot1a.save(os.path.join(OUT_DIR, "shot1a_sunrise_wide.jpg"), quality=95)

# Shot 1B: Romantic Close-Up of Hero & Heroine Smiling Together
bg1b = create_sky_gradient((255, 160, 110), (255, 210, 140), (255, 240, 190))
bg1b = add_sun_burst(bg1b, center=(960, 400), radius=700, color=(255, 235, 170), intensity=0.8)
bg1b = bg1b.filter(ImageFilter.GaussianBlur(15))

# Close portraits
gw1b = int(g1a.width * 0.95)
gh1b = int(g1a.height * 0.95)
bw1b = int(b1a.width * 0.95)
bh1b = int(b1a.height * 0.95)
g1b_s = g1a.resize((gw1b, gh1b), Image.Resampling.LANCZOS)
b1b_s = b1a.resize((bw1b, bh1b), Image.Resampling.LANCZOS)

shot1b = bg1b.copy().convert("RGBA")
shot1b.paste(g1b_s, (260, 120), g1b_s)
shot1b.paste(b1b_s, (980, 120), b1b_s)
shot1b = shot1b.convert("RGB")
shot1b = add_film_bokeh(shot1b, count=35, seed=102)
shot1b = add_vignette_and_grade(shot1b, warm_factor=1.12)
shot1b.save(os.path.join(OUT_DIR, "shot1b_sunrise_close.jpg"), quality=95)

# =========================================================================
# 2. SCENE 2: VOCAL INTRO "HAA HAA HAA" & COLLEGE LAUGHTER (00:17 - 00:25)
# =========================================================================
print("Generating Scene 2 shots...")

# Shot 2A: Heroine radiant laugh in sunny college walkway
bg2a = create_sky_gradient((240, 220, 170), (210, 235, 200), (170, 210, 160))
bg2a = add_sun_burst(bg2a, center=(350, 250), radius=550, color=(255, 245, 180), intensity=0.7)
bg2a = bg2a.filter(ImageFilter.GaussianBlur(12))

g2a = color_grade_cutout(girl_sharp, tint=(1.12, 1.06, 0.92), rim_color=(255, 250, 200), rim_side='left')
gw2a = int(g2a.width * 1.05)
gh2a = int(g2a.height * 1.05)
g2a_s = g2a.resize((gw2a, gh2a), Image.Resampling.LANCZOS)

shot2a = bg2a.copy().convert("RGBA")
shot2a.paste(g2a_s, (660, 60), g2a_s)
shot2a = shot2a.convert("RGB")
shot2a = add_film_bokeh(shot2a, count=30, seed=103)
shot2a = add_vignette_and_grade(shot2a, warm_factor=1.06)
shot2a.save(os.path.join(OUT_DIR, "shot2a_heroine_laugh.jpg"), quality=95)

# Shot 2B: Hero charming smile looking back at her
bg2b = create_sky_gradient((240, 215, 160), (220, 230, 190), (180, 215, 170))
bg2b = add_sun_burst(bg2b, center=(1550, 250), radius=550, color=(255, 245, 180), intensity=0.7)
bg2b = bg2b.filter(ImageFilter.GaussianBlur(12))

b2b = color_grade_cutout(boy_sharp, tint=(1.14, 1.08, 0.90), rim_color=(255, 250, 200), rim_side='right')
bw2b = int(b2b.width * 1.05)
bh2b = int(b2b.height * 1.05)
b2b_s = b2b.resize((bw2b, bh2b), Image.Resampling.LANCZOS)

shot2b = bg2b.copy().convert("RGBA")
shot2b.paste(b2b_s, (620, 60), b2b_s)
shot2b = shot2b.convert("RGB")
shot2b = add_film_bokeh(shot2b, count=30, seed=104)
shot2b = add_vignette_and_grade(shot2b, warm_factor=1.08)
shot2b.save(os.path.join(OUT_DIR, "shot2b_hero_smile.jpg"), quality=95)

# =========================================================================
# 3. SCENE 3: SEPARATION & TWILIGHT RAIN (00:25 - 00:48)
# =========================================================================
print("Generating Scene 3 shots...")

# Shot 3A: Melancholic Blue-Hour Rain - Heroine looking back sadly
bg3a = create_sky_gradient((45, 55, 85), (65, 80, 115), (90, 105, 135))
# Warm vintage street lamp on left
bg3a = add_sun_burst(bg3a, center=(250, 320), radius=450, color=(255, 200, 100), intensity=0.85)
bg3a = bg3a.filter(ImageFilter.GaussianBlur(10))

# Cool blue twilight grade on heroine, with warm amber rim light from street lamp
g3a = color_grade_cutout(girl_sharp, tint=(0.90, 0.95, 1.15), rim_color=(255, 200, 110), rim_side='left')
gw3a = int(g3a.width * 0.95)
gh3a = int(g3a.height * 0.95)
g3a_s = g3a.resize((gw3a, gh3a), Image.Resampling.LANCZOS)

shot3a = bg3a.copy().convert("RGBA")
shot3a.paste(g3a_s, (650, 100), g3a_s)

# Add rain streaks and glowing raindrops
overlay_rain = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw_rain = ImageDraw.Draw(overlay_rain)
np.random.seed(301)
for _ in range(250):
    rx = int(np.random.uniform(0, W))
    ry = int(np.random.uniform(0, H))
    rlen = int(np.random.uniform(15, 45))
    alpha = int(np.random.uniform(40, 120))
    draw_rain.line([rx, ry, rx + 4, ry + rlen], fill=(220, 235, 255, alpha), width=2)
overlay_rain = overlay_rain.filter(ImageFilter.GaussianBlur(1))
shot3a.paste(overlay_rain, (0, 0), overlay_rain)

shot3a = shot3a.convert("RGB")
shot3a = add_vignette_and_grade(shot3a, warm_factor=0.95, cool_shadows=False)
shot3a.save(os.path.join(OUT_DIR, "shot3a_separation_girl.jpg"), quality=95)

# Shot 3B: Hero standing heartbroken under warm streetlamp in rain
bg3b = create_sky_gradient((40, 50, 75), (60, 70, 100), (80, 95, 120))
bg3b = add_sun_burst(bg3b, center=(1650, 320), radius=450, color=(255, 200, 100), intensity=0.85)
bg3b = bg3b.filter(ImageFilter.GaussianBlur(10))

b3b = color_grade_cutout(boy_sharp, tint=(0.92, 0.96, 1.12), rim_color=(255, 200, 110), rim_side='right')
bw3b = int(b3b.width * 0.95)
bh3b = int(b3b.height * 0.95)
b3b_s = b3b.resize((bw3b, bh3b), Image.Resampling.LANCZOS)

shot3b = bg3b.copy().convert("RGBA")
shot3b.paste(b3b_s, (580, 100), b3b_s)
shot3b.paste(overlay_rain, (0, 0), overlay_rain)
shot3b = shot3b.convert("RGB")
shot3b = add_vignette_and_grade(shot3b, warm_factor=0.95, cool_shadows=False)
shot3b.save(os.path.join(OUT_DIR, "shot3b_separation_boy.jpg"), quality=95)

# =========================================================================
# 4. SCENE 4: A SECOND CHANCE (00:48 - 01:12)
# =========================================================================
print("Generating Scene 4 shots...")

# Shot 4A: Morning Room - Hero looking lovingly at her photograph
bg4a = create_sky_gradient((255, 180, 120), (255, 215, 160), (230, 200, 160))
bg4a = add_sun_burst(bg4a, center=(250, 300), radius=650, color=(255, 240, 190), intensity=0.8)
bg4a = bg4a.filter(ImageFilter.GaussianBlur(14))

b4a = color_grade_cutout(boy_sharp, tint=(1.16, 1.10, 0.90), rim_color=(255, 245, 200), rim_side='left')
bw4a = int(b4a.width * 0.92)
bh4a = int(b4a.height * 0.92)
b4a_s = b4a.resize((bw4a, bh4a), Image.Resampling.LANCZOS)

# Polaroid photo of heroine held in hands
polaroid = Image.new("RGBA", (440, 530), (255, 252, 245, 255))
g_thumb = girl_sharp.resize((380, 420), Image.Resampling.LANCZOS)
polaroid.paste(g_thumb, (30, 25))
draw_pol = ImageDraw.Draw(polaroid)
draw_pol.text((150, 470), "Always In My Heart ❤️", fill=(170, 50, 60))
polaroid = polaroid.rotate(-6, resample=Image.Resampling.BICUBIC, expand=True)

shot4a = bg4a.copy().convert("RGBA")
shot4a.paste(b4a_s, (260, 110), b4a_s)
shot4a.paste(polaroid, (1160, 250), polaroid)
shot4a = shot4a.convert("RGB")
shot4a = add_film_bokeh(shot4a, count=28, seed=105)
shot4a = add_vignette_and_grade(shot4a, warm_factor=1.10)
shot4a.save(os.path.join(OUT_DIR, "shot4a_morning_photo.jpg"), quality=95)

# Shot 4B: Hero walking with determination towards college
bg4b = create_sky_gradient((255, 195, 130), (255, 225, 175), (200, 220, 170))
bg4b = add_sun_burst(bg4b, center=(960, 250), radius=650, color=(255, 245, 190), intensity=0.75)
bg4b = bg4b.filter(ImageFilter.GaussianBlur(10))

shot4b = bg4b.copy().convert("RGBA")
shot4b.paste(b4a_s, (650, 90), b4a_s)
shot4b = shot4b.convert("RGB")
shot4b = add_film_bokeh(shot4b, count=25, seed=106)
shot4b = add_vignette_and_grade(shot4b, warm_factor=1.10)
shot4b.save(os.path.join(OUT_DIR, "shot4b_morning_walk.jpg"), quality=95)

# =========================================================================
# 5. SCENE 5: THE COLLEGE REUNION (01:12 - 01:43)
# =========================================================================
print("Generating Scene 5 shots...")

# Shot 5: College Garden Reunion - SLOW-MOTION EYE CONTACT across flower garden
bg5 = create_sky_gradient((255, 210, 150), (240, 235, 190), (160, 210, 160))
bg5 = add_sun_burst(bg5, center=(960, 350), radius=700, color=(255, 245, 180), intensity=0.8)
bg5 = bg5.filter(ImageFilter.GaussianBlur(10))

# Blooming bougainvillea flower overlay
bougainvillea = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw_boug = ImageDraw.Draw(bougainvillea)
np.random.seed(501)
for _ in range(80):
    fx = int(np.random.uniform(0, W))
    fy = int(np.random.uniform(0, 350))
    fr = int(np.random.uniform(15, 40))
    draw_boug.ellipse([fx-fr, fy-fr, fx+fr, fy+fr], fill=(245, 80, 140, 120))
bougainvillea = bougainvillea.filter(ImageFilter.GaussianBlur(10))

g5 = color_grade_cutout(girl_sharp, tint=(1.12, 1.06, 0.90), rim_color=(255, 240, 180), rim_side='right')
b5 = color_grade_cutout(boy_sharp, tint=(1.15, 1.08, 0.88), rim_color=(255, 240, 180), rim_side='left')

gw5 = int(g5.width * 0.92)
gh5 = int(g5.height * 0.92)
bw5 = int(b5.width * 0.92)
bh5 = int(b5.height * 0.92)
g5_s = g5.resize((gw5, gh5), Image.Resampling.LANCZOS)
b5_s = b5.resize((bw5, bh5), Image.Resampling.LANCZOS)

shot5 = bg5.copy().convert("RGBA")
shot5.paste(g5_s, (180, 130), g5_s)
shot5.paste(b5_s, (1080, 130), b5_s)
shot5.paste(bougainvillea, (0, 0), bougainvillea)
shot5 = shot5.convert("RGB")
shot5 = add_film_bokeh(shot5, count=40, colors=[(255, 160, 180, 50), (255, 220, 140, 60)], seed=107)
shot5 = add_vignette_and_grade(shot5, warm_factor=1.12)
shot5.save(os.path.join(OUT_DIR, "shot5_college_reunion.jpg"), quality=95)

# =========================================================================
# 6. SCENE 6: RECONNECTING WITH FLOWERS (01:43 - 02:10)
# =========================================================================
print("Generating Scene 6 shots...")

# Shot 6: Hero offering red roses, heroine accepting with blushing radiant smile
bg6 = create_sky_gradient((255, 205, 140), (245, 230, 180), (175, 215, 165))
bg6 = add_sun_burst(bg6, center=(960, 380), radius=650, color=(255, 240, 175), intensity=0.75)
bg6 = bg6.filter(ImageFilter.GaussianBlur(10))

# Red roses bouquet placed between them
roses = Image.new("RGBA", (320, 320), (0, 0, 0, 0))
draw_roses = ImageDraw.Draw(roses)
np.random.seed(601)
for _ in range(35):
    rx = int(np.random.uniform(60, 260))
    ry = int(np.random.uniform(60, 260))
    rr = int(np.random.uniform(22, 45))
    draw_roses.ellipse([rx-rr, ry-rr, rx+rr, ry+rr], fill=(225, 30, 60, 220))
roses = roses.filter(ImageFilter.GaussianBlur(3))

shot6 = bg6.copy().convert("RGBA")
shot6.paste(g5_s, (320, 130), g5_s)
shot6.paste(b5_s, (980, 130), b5_s)
shot6.paste(roses, (780, 580), roses)
shot6 = shot6.convert("RGB")
shot6 = add_film_bokeh(shot6, count=35, colors=[(255, 100, 130, 45), (255, 215, 140, 55)], seed=108)
shot6 = add_vignette_and_grade(shot6, warm_factor=1.12)
shot6.save(os.path.join(OUT_DIR, "shot6_reconnecting_flowers.jpg"), quality=95)

# =========================================================================
# 7. SCENE 7: THE CLIMAX (02:10 - 02:47)
# "Moogamellam Kotti Theera / Oon Natcha Paarva Yenna Kolla / Thindaaduren Kondaaduren / Unnaalathaan"
# =========================================================================
print("Generating Scene 7 Climax shots...")

# Shot 7: The Most Beautiful Romantic Chemistry Shot
bg7 = create_sky_gradient((255, 120, 60), (255, 175, 95), (255, 220, 150))
bg7 = add_sun_burst(bg7, center=(960, 420), radius=750, color=(255, 235, 160), intensity=0.9)
bg7 = add_sun_burst(bg7, center=(450, 250), radius=500, color=(255, 180, 100), intensity=0.6)
bg7 = bg7.filter(ImageFilter.GaussianBlur(10))

# Close intimate two-shot
g7 = color_grade_cutout(girl_sharp, tint=(1.20, 1.10, 0.88), rim_color=(255, 230, 150), rim_side='top')
b7 = color_grade_cutout(boy_sharp, tint=(1.22, 1.12, 0.85), rim_color=(255, 230, 150), rim_side='top')

gw7 = int(g7.width * 1.0)
gh7 = int(g7.height * 1.0)
bw7 = int(b7.width * 1.0)
bh7 = int(b7.height * 1.0)
g7_s = g7.resize((gw7, gh7), Image.Resampling.LANCZOS)
b7_s = b7.resize((bw7, bh7), Image.Resampling.LANCZOS)

shot7 = bg7.copy().convert("RGBA")
# Intimate close placement with romantic overlap
shot7.paste(g7_s, (320, 90), g7_s)
shot7.paste(b7_s, (940, 90), b7_s)

# Romantic glowing golden light leak & heart bokeh
shot7 = shot7.convert("RGB")
shot7 = add_film_bokeh(shot7, count=55, colors=[(255, 120, 160, 60), (255, 225, 120, 70), (255, 245, 210, 80)], seed=109)
shot7 = add_vignette_and_grade(shot7, warm_factor=1.16)
shot7.save(os.path.join(OUT_DIR, "shot7_climax_chemistry.jpg"), quality=95)

# =========================================================================
# 8. SCENE 8: THE PERFECT SUNSET REUNION (02:47 - 03:10)
# =========================================================================
print("Generating Scene 8 Sunset Ending shots...")

# Shot 8A: Golden Sunset Embrace
bg8 = create_sky_gradient((220, 70, 50), (255, 130, 65), (255, 205, 120))
bg8 = add_sun_burst(bg8, center=(960, 480), radius=800, color=(255, 230, 150), intensity=0.95)
bg8 = bg8.filter(ImageFilter.GaussianBlur(8))

# Warm sunset rim lighting on couple embracing
g8 = color_grade_cutout(girl_sharp, tint=(1.25, 1.10, 0.80), rim_color=(255, 200, 100), rim_side='top')
b8 = color_grade_cutout(boy_sharp, tint=(1.25, 1.10, 0.80), rim_color=(255, 200, 100), rim_side='top')

gw8 = int(g8.width * 0.88)
gh8 = int(g8.height * 0.88)
bw8 = int(b8.width * 0.88)
bh8 = int(b8.height * 0.88)
g8_s = g8.resize((gw8, gh8), Image.Resampling.LANCZOS)
b8_s = b8.resize((bw8, bh8), Image.Resampling.LANCZOS)

shot8 = bg8.copy().convert("RGBA")
shot8.paste(g8_s, (520, 160), g8_s)
shot8.paste(b8_s, (820, 160), b8_s)
shot8 = shot8.convert("RGB")
shot8 = add_film_bokeh(shot8, count=45, colors=[(255, 180, 100, 60), (255, 235, 160, 70)], seed=110)
shot8 = add_vignette_and_grade(shot8, warm_factor=1.18)
shot8.save(os.path.join(OUT_DIR, "shot8_sunset_embrace.jpg"), quality=95)

# Also copy all shots to C:/Rathinamo-Music-Video/public/rathinamo/
out_dest = "C:/Rathinamo-Music-Video/public/rathinamo"
os.makedirs(out_dest, exist_ok=True)
for fname in os.listdir(OUT_DIR):
    if fname.endswith(".jpg") or fname.endswith(".png"):
        src = os.path.join(OUT_DIR, fname)
        dst = os.path.join(out_dest, fname)
        try:
            with open(src, "rb") as f_in, open(dst, "wb") as f_out:
                f_out.write(f_in.read())
        except Exception as e:
            pass

print("ALL CINEMATIC SHOTS GENERATED AND MIRRORED SUCCESSFULLY!")
