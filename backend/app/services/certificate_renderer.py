import os
from datetime import datetime
from uuid import uuid4
from PIL import Image, ImageDraw, ImageFont, ImageFilter

RENDER_DIR = os.path.join(os.path.dirname(__file__), "../../rendered")
os.makedirs(RENDER_DIR, exist_ok=True)

FONT_DIR = os.path.join(os.path.dirname(__file__), "../../fonts")
os.makedirs(FONT_DIR, exist_ok=True)


def _get_font(size: int):
    candidates = [
        os.path.join(FONT_DIR, "DejaVuSans-Bold.ttf"),
        "arial.ttf",
        os.path.join(os.environ.get("WINDIR", "C:\\Windows"), "Fonts", "arial.ttf"),
        os.path.join(os.environ.get("WINDIR", "C:\\Windows"), "Fonts", "calibri.ttf"),
        os.path.join(os.environ.get("WINDIR", "C:\\Windows"), "Fonts", "times.ttf"),
        "DejaVuSans-Bold.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except (IOError, OSError):
                continue
    return ImageFont.load_default()


def render_certificate(
    template_path: str,
    signature_path: str,
    student_name: str,
    credential_name: str,
    issuer_name: str = "VeriChain Institution",
    event_date: str | None = None,
) -> str:
    if event_date is None:
        event_date = datetime.now().strftime("%B %d, %Y")

    template = Image.open(template_path).convert("RGBA")
    overlay = Image.new("RGBA", template.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    w, h = template.size

    # ---- Sizes (responsive to template) ----
    name_size = max(int(w * 0.035), 40)
    title_size = max(int(w * 0.022), 24)
    date_size = max(int(w * 0.018), 20)
    issuer_size = max(int(w * 0.018), 20)

    name_font = _get_font(name_size)
    title_font = _get_font(title_size)
    date_font = _get_font(date_size)
    issuer_font = _get_font(issuer_size)

    # ---- Student Name (center, ~45% from top) ----
    name_bbox = draw.textbbox((0, 0), student_name, font=name_font)
    name_x = (w - (name_bbox[2] - name_bbox[0])) // 2
    name_y = int(h * 0.42)
    draw.text((name_x, name_y), student_name, fill=(30, 30, 30, 255), font=name_font)

    # ---- Credential Title (center, below name) ----
    title_bbox = draw.textbbox((0, 0), credential_name, font=title_font)
    title_x = (w - (title_bbox[2] - title_bbox[0])) // 2
    title_y = name_y + int(h * 0.07)
    draw.text((title_x, title_y), credential_name, fill=(60, 60, 60, 255), font=title_font)

    # ---- Issuer (center, below title) ----
    issuer_bbox = draw.textbbox((0, 0), issuer_name, font=issuer_font)
    issuer_x = (w - (issuer_bbox[2] - issuer_bbox[0])) // 2
    issuer_y = title_y + int(h * 0.05)
    draw.text((issuer_x, issuer_y), issuer_name, fill=(100, 100, 100, 255), font=issuer_font)

    # ---- Date (bottom-left) ----
    date_bbox = draw.textbbox((0, 0), event_date, font=date_font)
    date_x = int(w * 0.08)
    date_y = h - int(h * 0.1)
    draw.text((date_x, date_y), event_date, fill=(80, 80, 80, 255), font=date_font)

    # ---- Digital Signature (bottom-right) ----
    if signature_path and os.path.exists(signature_path):
        sig = Image.open(signature_path).convert("RGBA")
        sig_max_w = int(w * 0.12)
        sig_ratio = sig_max_w / sig.width
        sig_h = int(sig.height * sig_ratio)
        sig_resized = sig.resize((sig_max_w, sig_h), Image.LANCZOS)

        sig_x = w - sig_max_w - int(w * 0.08)
        sig_y = h - sig_h - int(h * 0.08)
        overlay.paste(sig_resized, (sig_x, sig_y), sig_resized)

    # ---- Compose ----
    result = Image.alpha_composite(template, overlay).convert("RGB")

    out_name = f"cert_{uuid4().hex}.png"
    out_path = os.path.join(RENDER_DIR, out_name)
    result.save(out_path, quality=95)
    return out_path
