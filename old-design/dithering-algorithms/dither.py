import numpy as np
from PIL import Image
import dithering

def hex_to_rgb(hex_color):
    hex_color = hex_color.lstrip("#")
    return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))

def luminance(rgb):
    r, g, b = rgb
    return 0.299 * r + 0.587 * g + 0.114 * b

# Load and grayscale
# img = Image.open("images/IMG_4224.png").convert("L")

# Replace the standard .convert("L") step with this custom weighting
img_rgba = Image.open("images/IMG_4224.png").convert("RGBA")
background = Image.new("RGBA", img_rgba.size, (0, 0, 0, 255))
composited = Image.alpha_composite(background, img_rgba).convert("RGB")

rgb_arr = np.array(composited, dtype=np.float32)

# custom weights: more red, less green, than standard luminance
# standard is 0.299R + 0.587G + 0.114B -- this pulls weight toward red
gray_arr = 0.5 * rgb_arr[..., 0] + 0.4 * rgb_arr[..., 1] + 0.1 * rgb_arr[..., 2]
gray_arr = np.clip(gray_arr, 0, 255).astype(np.uint8)

img = Image.fromarray(gray_arr)

# downscale before dithering
scale_factor = 4
small_size = (img.width // scale_factor, img.height // scale_factor)
img = img.resize(small_size, Image.LANCZOS)

arr = np.array(img, dtype=np.float32)

# --- NEW: percentile-based levels stretch instead of fixed-midpoint contrast ---
black_point = np.percentile(arr, 2)
white_point = np.percentile(arr, 30)  
arr = np.clip(arr, 0, 255)

# gamma adjustment
arr = arr / 255.0
gamma = 1.0
arr = np.power(arr, gamma)
arr = arr * 255

# palette: black, dark shade of accent, light shade of accent
color_palette = ["#000000", "#4a7c1f", "#c4d600"]

lums = [luminance(hex_to_rgb(c)) for c in color_palette]
dark_lum = min(lums)
light_lum = max(lums)

arr = arr / 255.0
arr = dark_lum + arr * (light_lum - dark_lum)
arr = np.clip(arr, 0, 255).astype(np.uint8)

img_processed = Image.fromarray(arr).convert("RGB")

dithered_image = dithering.dither(img_processed, method="floyd-steinberg", palette=color_palette)

final_size = (dithered_image.width * scale_factor, dithered_image.height * scale_factor)
dithered_image = dithered_image.resize(final_size, Image.NEAREST)

dithered_image.save("images/dithered_IMG_4224_floyd_steinberg.jpg")