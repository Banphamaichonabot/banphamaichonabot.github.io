# สร้างหน้าลิงก์รายผืน p/<รหัส>/index.html จากระบบคลัง
# หน้านี้มีรูปผ้าผืนนั้นฝังไว้ในแท็ก og:image เมื่อส่งลิงก์ใน Messenger/Facebook จะโชว์รูปผ้า
# คนกดลิงก์จะถูกพาไปหน้าเว็บร้านที่เปิดผืนนั้นไว้ให้เลย
import json, os, shutil, urllib.request, html

API = "https://hokoxlnjplkaxufsutsl.supabase.co/functions/v1/silk-api"
KEY = "sb_publishable_QpJ4XNEF2CZii9cbcTShdg_ZQiMosLl"
IMG = "https://hokoxlnjplkaxufsutsl.supabase.co/storage/v1/object/public/silk/"
SITE = "https://banphamaichonabot.github.io/"

req = urllib.request.Request(API, data=json.dumps({"action": "shop"}).encode(),
                             headers={"content-type": "application/json", "apikey": KEY})
items = json.load(urllib.request.urlopen(req, timeout=60))["items"]

def name(i):
    mud = "มัดหมี่" in (i.get("tech") or "")
    n = ("ผ้าไหมลาย" + i["pattern"]) if i.get("pattern") else ("ผ้าไหมมัดหมี่" if mud else "ผ้าไหมทอมือ")
    if i.get("color_main"): n += " สี" + i["color_main"]
    if (i.get("qty") or 1) > 1: n += f" (มี {i['qty']} ผืน)"
    return n

out = "p"
if os.path.isdir(out): shutil.rmtree(out)
os.makedirs(out)
for i in items:
    code = i["code"]
    if not code or not i.get("img_path"): continue
    title = f"{code} {name(i)} ฿{int(i.get('price') or 0):,}" + (" / ผืน" if (i.get("qty") or 1) > 1 else "")
    desc = " ".join(x for x in [i.get("silk"), i.get("tech"), i.get("size")] if x) or "ผ้าไหมทอมือ บ้านผ้าไหมชนบท"
    img = IMG + "/".join(urllib.request.quote(s) for s in i["img_path"].split("/"))
    url = f"{SITE}p/{code}/"
    to = f"{SITE}#p/{urllib.request.quote(code)}"
    e = html.escape
    page = f"""<!doctype html><html lang="th"><head><meta charset="utf-8">
<title>{e(title)} | บ้านผ้าไหมชนบท</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:type" content="product"><meta property="og:site_name" content="บ้านผ้าไหมชนบท">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{e(url)}"><meta property="og:image" content="{e(img)}">
<meta property="og:image:width" content="1050"><meta property="og:image:height" content="1400">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{e(url)}">
<!-- ไม่ใช้ meta refresh เพราะ Facebook จะตามไปหน้าแรกแล้วเอารูปโลโก้แทนรูปผ้า -->
</head><body style="font-family:sans-serif;text-align:center;padding:40px">
<img src="{e(img)}" alt="" style="max-width:320px;width:100%;border-radius:12px"><p>{e(title)}</p>
<p><a href="{e(to)}">ดูผ้าผืนนี้ที่เว็บบ้านผ้าไหมชนบท</a></p>
<script>location.replace({json.dumps(to)})</script></body></html>
"""
    os.makedirs(f"{out}/{code}", exist_ok=True)
    open(f"{out}/{code}/index.html", "w", encoding="utf-8").write(page)
print(len(items), "items")
