#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
抓取 Eonun 在网易云音乐的最新作品（专辑 / 单曲），生成首屏「专辑册」数据。

输出：static/data/works.js  ->  window.EONUN_WORKS = {...}
用 JS 文件而不是 JSON，是为了在 file:// 双击打开时也能读取（不受 fetch CORS 限制）。

只在构建时运行，浏览器端不直接请求网易云（其接口无 CORS 头，前端拿不到）。
GitHub Actions 每次部署都会重新跑一次，因此线上数据始终是发布时的最新状态。

用法：python tools/scripts/fetch_works.py [artist_id]
"""
import json
import re
import ssl
import sys
import time
import urllib.request
from datetime import datetime, timezone, timedelta

ARTIST_ID = int(sys.argv[1]) if len(sys.argv) > 1 else 32607946
SPOTIFY_URL = "https://open.spotify.com/artist/7ok2w55yMiwbUvrlVn9mBW"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
HEADERS = {"User-Agent": UA, "Referer": "https://music.163.com/", "Accept": "application/json"}
CST = timezone(timedelta(hours=8))


def fetch(url, tries=3):
    ctx = ssl._create_unverified_context()
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=20, context=ctx) as r:
                return json.loads(r.read().decode("utf-8", "ignore"))
        except Exception as e:  # 网络抖动重试
            last = e
            time.sleep(1.5 * (i + 1))
    raise last


def big_cover(url, size=600):
    """网易云封面可加 param 参数按需取尺寸，省流量。"""
    if not url:
        return ""
    return re.sub(r"\?param=.*$", "", url) + "?param=%dy%d" % (size, size)


def main():
    data = fetch("https://music.163.com/api/artist/albums/%d?limit=50&offset=0" % ARTIST_ID)
    artist = data.get("artist") or {}
    raw = data.get("hotAlbums") or []

    albums = []
    for a in raw:
        ts = (a.get("publishTime") or 0) / 1000.0
        dt = datetime.fromtimestamp(ts, CST) if ts else None
        names = [x.get("name") for x in (a.get("artists") or []) if x.get("name")]
        albums.append({
            "id": a.get("id"),
            "title": (a.get("name") or "").strip(),
            "cover": big_cover(a.get("picUrl")),
            "date": dt.strftime("%Y.%m") if dt else "",
            "year": dt.strftime("%Y") if dt else "",
            "fullDate": dt.strftime("%Y-%m-%d") if dt else "",
            "label": (a.get("company") or "").strip(),
            "artists": names,
            "url": "https://music.163.com/album?id=%s" % a.get("id"),
            "sort": ts,
        })

    # 最新在前；同名合辑按时间兜底
    albums.sort(key=lambda x: (-(x["sort"] or 0), x["title"]))
    for a in albums:
        a.pop("sort", None)

    out = {
        "generatedAt": datetime.now(CST).strftime("%Y-%m-%d %H:%M"),
        "artist": {
            "id": ARTIST_ID,
            "name": artist.get("name") or "Eonun",
            "avatar": big_cover(artist.get("picUrl"), 300),
            "netease": "https://music.163.com/#/artist?id=%d" % ARTIST_ID,
            "spotify": SPOTIFY_URL,
        },
        "albums": albums,
    }

    payload = json.dumps(out, ensure_ascii=False, indent=1)
    with open("static/data/works.js", "w", encoding="utf-8", newline="\n") as f:
        f.write("/* 自动生成，请勿手改：python tools/scripts/fetch_works.py */\n")
        f.write("window.EONUN_WORKS = " + payload + ";\n")
    print("works.js: %d releases, generated %s" % (len(albums), out["generatedAt"]))


if __name__ == "__main__":
    main()
