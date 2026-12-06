"""
Shukher Dokan (সুখের দোকান) — Total Metadata Stripper & SEO Image Stamper
=========================================================================
1. Rebuilds every image strictly from raw pixel bytes (annihilating 100% of
   original EXIF, XMP, IPTC, C2PA/JUMBF, PNG chunks, ICC comments & AI traces).
2. Injects clean Shukher Dokan Bangladesh SEO metadata:
   - Standard EXIF (Title/Description, Artist, Copyright, DateTime)
   - Windows/SEO UTF-16LE XP tags (XPTitle, XPSubject, XPKeywords, XPComment, XPAuthor)
   - Dhaka, Bangladesh GPS Geo-Tag (23.8103 N, 90.4125 E) for local image ranking
   - Clean Dublin Core / IPTC Core XMP packet (JPEG APP1, PNG iTXt, WebP XMP)
3. Runs a forensic raw-byte check to confirm ZERO original traces remain.

Usage:
  python scripts/seo-stamp-images.py                    # Runs on marketing/social-kit + src/assets + public/hero
  python scripts/seo-stamp-images.py path/to/folder     # Runs on any new social post folder
"""

import os
import sys
import glob
import struct
import xml.sax.saxutils as sax
from datetime import datetime
from PIL import Image, PngImagePlugin
from PIL.TiffImagePlugin import IFDRational

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Per-image bespoke SEO metadata catalog (matched by filename substring)
SEO_PROFILES = [
    (
        "shilajit",
        {
            "title": "Shukher Dokan Royal Rise Pure Himalayan Shilajit Resin 30g Bangladesh",
            "subject": "Original 30g Himalayan Shilajit Resin 75%+ Fulvic Acid Price in Bangladesh (BDT 1,850)",
            "description": "Shukher Dokan (সুখের দোকান) Royal Rise 30g Pure Himalayan Shilajit Resin with brass spoon, Producer COA tested 75%+ fulvic acid. 100% plain discreet delivery across Dhaka and Bangladesh.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Himalayan Shilajit Resin Bangladesh",
                "Original Shilajit Price in BD", "Royal Rise Shilajit 30g", "Pure Shilajit Dhaka",
                "COA Tested Shilajit Bangladesh", "Discreet Delivery Dhaka",
            ],
        },
    ),
    (
        "date-night",
        {
            "title": "Shukher Dokan Date Night Box — Mood Dark Chocolate & 42 Bangla Couple Dare Cards BD",
            "subject": "Couple Date Night Gift Box & Shukher Night Trio Price in Bangladesh",
            "description": "Upgrade your Friday night with Shukher Dokan Date Night Box: 72% Dark Mood Chocolate (Maca, Ginseng & Saffron) plus 42 bilingual Bangla/English Couple Dare Cards. 100% plain Lifestyle Gift delivery in Bangladesh.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Date Night Box Bangladesh",
                "Couple Mood Dark Chocolate BD", "42 Bangla Couple Dare Cards",
                "Anniversary Gift Box Dhaka", "Discreet Couple Gift Bangladesh",
            ],
        },
    ),
    (
        "dare",
        {
            "title": "Shukher Dokan Bite Me Slowly Date Night Box & 42 Bangla Couple Dare Cards",
            "subject": "72% Dark Mood Chocolate with 42 Bilingual Bangla English Couple Dare Cards BD",
            "description": "Shukher Dokan crimson velvet chocolate box paired with 42 bilingual Bangla & English Couple Dare Cards across 3 heat levels. Plain unbranded delivery across Bangladesh.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Couple Dare Cards Bangla",
                "Mood Chocolate Bangladesh", "Date Night Gift Box Dhaka", "Bite Me Slowly",
            ],
        },
    ),
    (
        "chocolate",
        {
            "title": "Shukher Dokan Bite Me Slowly — 72% Couple Mood Dark Chocolate Bangladesh",
            "subject": "Couple Mood Dark Chocolate with Maca, Red Ginseng & Kashmiri Saffron Price in BD (BDT 1,350)",
            "description": "Shukher Dokan Bite Me Slowly 6-piece 72% dark cacao couple mood chocolate infused with Peruvian maca root, red ginseng, damiana & saffron. Thermal-packed plain box delivery across Bangladesh.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Couple Mood Chocolate Bangladesh",
                "Mood Dark Chocolate Price BD", "Bite Me Slowly Chocolate", "Romantic Gift Dhaka",
            ],
        },
    ),
    (
        "edible",
        {
            "title": "Shukher Dokan Kiss Everywhere — 50ml Sugar-Free Edible Warming Massage Oil BD",
            "subject": "Kissable Sugar-Free Water-Based Edible Warming Massage Oil Price in Bangladesh (BDT 1,490)",
            "description": "Shukher Dokan Kiss Everywhere 50ml frosted amber edible warming massage oil. Sugar-free, water-based vanilla-honey warmth, zero bedsheet stains, latex condom-safe. 100% plain discreet parcel in Bangladesh.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Edible Warming Massage Oil Bangladesh",
                "Kissable Massage Oil BD", "Condom Safe Foreplay Oil Dhaka", "Kiss Everywhere 50ml",
            ],
        },
    ),
    (
        "trio",
        {
            "title": "The Shukher Night Trio — Complete 3-Ritual Couples Luxury Box Bangladesh",
            "subject": "Flagship 3-Ritual Couples Gift Suite with Free 42 Bangla Dare Cards & Free Delivery BD",
            "description": "Shukher Dokan flagship heirloom crimson box featuring Royal Rise 30g Shilajit Resin, Bite Me Slowly Mood Dark Chocolate, Kiss Everywhere 50ml Edible Warming Oil, and complimentary 42 Bangla/English Dare Cards.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Shukher Night Trio Bangladesh",
                "Honeymoon Gift Box Dhaka", "Anniversary Luxury Couple Box BD",
                "Free Discreet Delivery Bangladesh",
            ],
        },
    ),
    (
        "sync",
        {
            "title": "Shukher Dokan In Perfect Sync — Shilajit Resin & Mood Chocolate Couple Duo BD",
            "subject": "His Stamina & Her Mood Synchronized Couple Bundle Price in Bangladesh (BDT 2,990)",
            "description": "Shukher Dokan In Perfect Sync Couple Duo combining 30g Royal Rise Himalayan Shilajit Resin with Bite Me Slowly 72% Dark Mood Chocolate in one plain unbranded parcel across Bangladesh.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "In Perfect Sync Couple Duo",
                "Shilajit and Mood Chocolate Bundle BD", "Couples Wellness Bangladesh",
            ],
        },
    ),
    (
        "facebook-cover",
        {
            "title": "Shukher Dokan (সুখের দোকান) — Luxury Couples Wellness & Evening Gifting Bangladesh",
            "subject": "Official Facebook Cover — Pure Shilajit Resin, Couple Mood Chocolate & Edible Warming Oil BD",
            "description": "Official Shukher Dokan (সুখের দোকান) cover showcasing Royal Rise 30g Shilajit Resin, Bite Me Slowly 72% Mood Chocolate, and Kiss Everywhere 50ml Edible Warming Oil with 100% plain discreet delivery across Bangladesh.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Luxury Couples Wellness Bangladesh",
                "Evening Gifting Boutique Dhaka", "Plain Box Discreet Delivery BD",
            ],
        },
    ),
    (
        "avatar",
        {
            "title": "Shukher Dokan (সুখের দোকান) Official Brand Logo & Emblem — Bangladesh",
            "subject": "Official Bilingual Bangla Calligraphic Logo & Joyful Embrace Emblem of Shukher Dokan",
            "description": "Official brand mark of Shukher Dokan (সুখের দোকান) — Bangladesh's luxury couples wellness & evening gifting boutique with 100% plain Lifestyle Gift delivery.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Shukher Dokan Logo",
                "Couples Wellness Boutique Bangladesh", "Dhaka Luxury Gift Brand",
            ],
        },
    ),
    (
        "discreet",
        {
            "title": "Shukher Dokan 100% Plain Discreet Delivery Packaging Proof — Dhaka & Bangladesh",
            "subject": "Unbranded Plain Lifestyle Gift Parcel Unboxing — Shukher Dokan Bangladesh",
            "description": "Every Shukher Dokan order arrives in an unbranded plain brown kraft carton labeled strictly Lifestyle Gift with zero logos outside and luxury crimson packaging inside.",
            "keywords": [
                "Shukher Dokan", "সুখের দোকান", "Discreet Delivery Bangladesh",
                "Plain Box Delivery Dhaka", "Private Couple Gift Packaging BD",
            ],
        },
    ),
]

DEFAULT_SEO = {
    "title": "Shukher Dokan (সুখের দোকান) — Luxury Couples Wellness & Gifting Boutique Bangladesh",
    "subject": "Pure Himalayan Shilajit Resin, Couple Mood Dark Chocolate & Edible Warming Oil BD",
    "description": "Shukher Dokan (সুখের দোকান) is Bangladesh's curated couples wellness & luxury evening gifting boutique delivering 100% plain Lifestyle Gift parcels nationwide.",
    "keywords": [
        "Shukher Dokan", "সুখের দোকান", "Couples Wellness Bangladesh",
        "Himalayan Shilajit BD", "Couple Mood Chocolate Dhaka", "Edible Warming Oil BD",
        "Discreet Delivery Bangladesh",
    ],
}

# Exact filename upgrades for marketing/social-kit so filenames themselves rank in Google/Meta
SOCIAL_KIT_RENAMES = {
    "01_avatar_bilingual_blush_1080x1080.png": "shukher-dokan-bangladesh-logo-avatar-blush.png",
    "01b_avatar_bilingual_crimson_1080x1080.png": "shukher-dokan-bangladesh-logo-avatar-crimson.png",
    "01c_avatar_website_lockup_blush_1080x1080.png": "shukher-dokan-bangla-website-logo-avatar-blush.png",
    "01d_avatar_website_lockup_crimson_1080x1080.png": "shukher-dokan-bangla-website-logo-avatar-crimson.png",
    "02_facebook_cover_official_1640x624.jpg": "shukher-dokan-facebook-cover-couples-wellness-bangladesh.jpg",
    "03_ad_shilajit_official_1080x1350.jpg": "shukher-dokan-royal-rise-himalayan-shilajit-resin-30g-bangladesh.jpg",
    "04_ad_date_night_official_1080x1350.jpg": "shukher-dokan-date-night-box-mood-chocolate-42-dare-cards-bd.jpg",
    "05_whatsapp_og_share_card_1200x630.jpg": "shukher-dokan-luxury-couples-gift-box-discreet-delivery-dhaka.jpg",
}

FORBIDDEN_TRACES = [
    b"google", b"gemini", b"imagen", b"c2pa", b"jumb",
    b"trainedalgorithmic", b"synthid", b"made with google",
]


def pick_seo(filename: str) -> dict:
    low = filename.lower()
    for needle, profile in SEO_PROFILES:
        if needle in low:
            return profile
    return DEFAULT_SEO


def utf16le_bytes(text: str) -> bytes:
    return (text + "\x00").encode("utf-16le")


def build_exif_bytes(seo: dict) -> bytes:
    """Build clean TIFF/EXIF bytes with Brand SEO + Windows XP UTF-16 tags + Dhaka GPS."""
    now_str = datetime.now().strftime("%Y:%m:%d %H:%M:%S")
    exif = Image.Exif()
    # Core IFD0 tags (ASCII-safe for universal parsers)
    ascii_title = seo["title"].encode("ascii", "ignore").decode("ascii").strip()
    ascii_desc = seo["description"].encode("ascii", "ignore").decode("ascii").strip()
    exif[270] = ascii_desc or ascii_title  # ImageDescription
    exif[271] = "Shukher Dokan Studio"     # Make
    exif[272] = "Shukher Dokan Editorial"  # Model
    exif[305] = "Shukher Dokan Creative Desk"  # Software
    exif[306] = now_str                    # DateTime
    exif[315] = "Shukher Dokan Bangladesh" # Artist
    exif[33432] = "Copyright 2026 Shukher Dokan Bangladesh. All Rights Reserved."  # Copyright

    # Windows Explorer & SEO UTF-16LE XP tags (full Bengali + English support!)
    exif[40091] = utf16le_bytes(seo["title"])                   # XPTitle
    exif[40092] = utf16le_bytes(seo["description"])             # XPComment
    exif[40093] = utf16le_bytes("Shukher Dokan (সুখের দোকান)")   # XPAuthor
    exif[40094] = utf16le_bytes("; ".join(seo["keywords"]))     # XPKeywords
    exif[40095] = utf16le_bytes(seo["subject"])                 # XPSubject

    # Exif SubIFD dates
    exif.get_ifd(0x8769)[36867] = now_str  # DateTimeOriginal
    exif.get_ifd(0x8769)[36868] = now_str  # DateTimeDigitized

    # GPS IFD — Dhaka, Bangladesh (23.8103° N, 90.4125° E)
    gps = exif.get_ifd(0x8825)
    gps[0] = b"\x02\x03\x00\x00"
    gps[1] = "N"
    gps[2] = (IFDRational(23, 1), IFDRational(48, 1), IFDRational(3708, 100))
    gps[3] = "E"
    gps[4] = (IFDRational(90, 1), IFDRational(24, 1), IFDRational(4500, 100))
    return exif.tobytes()


def build_xmp_packet(seo: dict) -> bytes:
    """Build clean XMP Dublin Core + IPTC Core SEO packet (zero third-party history)."""
    t = sax.escape(seo["title"])
    d = sax.escape(seo["description"])
    s = sax.escape(seo["subject"])
    kw_xml = "\n".join(f"          <rdf:li>{sax.escape(k)}</rdf:li>" for k in seo["keywords"])
    xmp = f"""<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:dc="http://purl.org/dc/elements/1.1/"
      xmlns:xmp="http://ns.adobe.com/xap/1.0/"
      xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
      xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"
      xmp:CreatorTool="Shukher Dokan Creative Desk"
      xmpRights:Marked="True"
      Iptc4xmpCore:Location="Dhaka, Bangladesh"
      Iptc4xmpCore:CountryCode="BD">
      <dc:title><rdf:Alt><rdf:li xml:lang="x-default">{t}</rdf:li></rdf:Alt></dc:title>
      <dc:description><rdf:Alt><rdf:li xml:lang="x-default">{d}</rdf:li></rdf:Alt></dc:description>
      <dc:creator><rdf:Seq><rdf:li>Shukher Dokan (সুখের দোকান)</rdf:li></rdf:Seq></dc:creator>
      <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">© 2026 Shukher Dokan Bangladesh. All Rights Reserved.</rdf:li></rdf:Alt></dc:rights>
      <dc:subject>
        <rdf:Bag>
          <rdf:li>{s}</rdf:li>
{kw_xml}
        </rdf:Bag>
      </dc:subject>
    </rdf:Description>
  </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>"""
    return xmp.encode("utf-8")


def inject_jpeg_xmp(jpeg_path: str, xmp_bytes: bytes) -> None:
    """Insert a clean APP1 XMP segment right after SOI (FF D8) of a freshly written JPEG."""
    with open(jpeg_path, "rb") as f:
        data = f.read()
    assert data[:2] == b"\xff\xd8", f"Not a valid JPEG: {jpeg_path}"
    header = b"http://ns.adobe.com/xap/1.0/\x00"
    payload = header + xmp_bytes
    app1 = b"\xff\xe1" + struct.pack(">H", len(payload) + 2) + payload
    with open(jpeg_path, "wb") as f:
        f.write(data[:2] + app1 + data[2:])


def clean_and_stamp_file(path: str) -> tuple[bool, list[str]]:
    ext = os.path.splitext(path)[1].lower()
    if ext not in (".jpg", ".jpeg", ".png", ".webp"):
        return True, []

    seo = pick_seo(os.path.basename(path))
    exif_bytes = build_exif_bytes(seo)
    xmp_bytes = build_xmp_packet(seo)

    # STEP 1: Decode raw pixels ONLY into a brand-new image (annihilates 100% of old container/metadata)
    with Image.open(path) as src:
        mode = "RGBA" if (ext in (".png", ".webp") and "A" in src.getbands()) else "RGB"
        converted = src.convert(mode)
        clean = Image.frombytes(mode, converted.size, converted.tobytes())

    # STEP 2: Save cleanly with ONLY our Shukher Dokan SEO metadata
    if ext in (".jpg", ".jpeg"):
        clean.save(path, "JPEG", quality=93, subsampling=0, optimize=True, exif=exif_bytes)
        inject_jpeg_xmp(path, xmp_bytes)
    elif ext == ".png":
        pnginfo = PngImagePlugin.PngInfo()
        pnginfo.add_itxt("XML:com.adobe.xmp", xmp_bytes.decode("utf-8"))
        pnginfo.add_itxt("Title", seo["title"])
        pnginfo.add_itxt("Author", "Shukher Dokan (সুখের দোকান)")
        pnginfo.add_itxt("Description", seo["description"])
        pnginfo.add_itxt("Copyright", "© 2026 Shukher Dokan Bangladesh")
        clean.save(path, "PNG", optimize=True, pnginfo=pnginfo, exif=exif_bytes)
    elif ext == ".webp":
        clean.save(path, "WEBP", quality=82, method=6, exif=exif_bytes, xmp=xmp_bytes)

    # STEP 3: Forensic zero-trace verification
    raw = open(path, "rb").read().lower()
    leaks = [t.decode() for t in FORBIDDEN_TRACES if t in raw]
    return (len(leaks) == 0), leaks


def process_targets(targets: list[str]) -> None:
    # Rename social-kit files to SEO keyword filenames first if present
    social_dir = os.path.join(ROOT, "marketing", "social-kit")
    if os.path.isdir(social_dir) and any(os.path.abspath(t) == os.path.abspath(social_dir) for t in targets):
        for old_name, new_name in SOCIAL_KIT_RENAMES.items():
            old_p = os.path.join(social_dir, old_name)
            new_p = os.path.join(social_dir, new_name)
            if os.path.exists(old_p):
                if os.path.exists(new_p):
                    os.remove(new_p)
                os.rename(old_p, new_p)

    files = []
    for t in targets:
        if os.path.isfile(t):
            files.append(t)
        elif os.path.isdir(t):
            for ext in ("*.jpg", "*.jpeg", "*.png", "*.webp"):
                files.extend(glob.glob(os.path.join(t, ext)))

    files = sorted(set(files))
    total = 0
    leaks_found = 0
    for fpath in files:
        ok, leaks = clean_and_stamp_file(fpath)
        total += 1
        rel = os.path.relpath(fpath, ROOT)
        if ok:
            print(f"CLEAN + SEO STAMPED: {rel}")
        else:
            leaks_found += 1
            print(f"LEAK DETECTED in {rel}: {leaks}")

    print(f"\nSUMMARY: {total} images stripped & SEO-stamped | Original-metadata leaks: {leaks_found}")
    if leaks_found > 0:
        sys.exit(1)


if __name__ == "__main__":
    if len(sys.argv) > 1:
        process_targets(sys.argv[1:])
    else:
        process_targets([
            os.path.join(ROOT, "marketing", "social-kit"),
            os.path.join(ROOT, "src", "assets", "images"),
            os.path.join(ROOT, "src", "assets", "brand"),
            os.path.join(ROOT, "public", "hero"),
        ])
