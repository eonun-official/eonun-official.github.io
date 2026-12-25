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
import os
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
HEADERS = {
    "User-Agent": UA,
    "Referer": "https://music.163.com/",
    "Accept": "application/json",
    # 游客 Cookie：实测可显著降低批量请求时的 -462 限流，无需登录态
    "Cookie": "NMTID=test; __csrf=; MUSIC_U=;",
}
CST = timezone(timedelta(hours=8))

# ===== 人工补丁（不改检索逻辑）=====
# 不展示的专辑 ID
BLOCKLIST = {242720338, 128202189, 362250023}
# 这些合辑播放指定曲目，而不是第一首：专辑 ID -> (songId, songName)
FORCE_SONG = {
    126773925: (1841482746, "T H E L A S T W A R"),
    145344364: (1949353333, "重 机 能"),
}


def apply_patches(albums):
    out = []
    for a in albums:
        if a.get("id") in BLOCKLIST:
            continue
        if a.get("id") in FORCE_SONG:
            sid, name = FORCE_SONG[a["id"]]
            a["songId"] = sid
            a["songName"] = name
            a["title"] = name  # 合辑显示曲名，不显示合辑名
        out.append(a)
    return out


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


def album_songs(album_id):
    """取专辑曲目。接口有两种返回结构；网易云会限流（code -462），退避重试。"""
    d = None
    for wait in (0, 4, 8):
        if wait:
            time.sleep(wait)
        try:
            d = fetch("https://music.163.com/api/album/%s" % album_id, tries=1)
        except Exception:
            continue
        if d.get("code") == 200:
            break
    if not d:
        return []
    if isinstance(d.get("data"), dict):
        d = d["data"]
    songs = d.get("songs")
    if not songs and isinstance(d.get("album"), dict):
        songs = d["album"].get("songs")
    return songs or []


def main():
    data = fetch("https://music.163.com/api/artist/albums/%d?limit=50&offset=0" % ARTIST_ID)
    artist = data.get("artist") or {}
    raw = data.get("hotAlbums") or []

    albums = []
    for a in raw:
        ts = (a.get("publishTime") or 0) / 1000.0
        dt = datetime.fromtimestamp(ts, CST) if ts else None
        names = [x.get("name") for x in (a.get("artists") or []) if x.get("name")]
        aid = a.get("id")

        # 首曲 ID：本站没有试听文件时，用它走网易云外链兜底播放
        songs = album_songs(aid)
        time.sleep(1.6)
        first = songs[0] if songs else {}

        # 本站自托管试听：static/audio/<专辑ID>.mp3
        preview = ""
        for ext in ("mp3", "m4a"):
            rel = "audio/%s.%s" % (aid, ext)
            if os.path.exists(os.path.join("static", rel)):
                preview = rel
                break

        albums.append({
            "id": aid,
            "title": (a.get("name") or "").strip(),
            "cover": big_cover(a.get("picUrl")),
            "date": dt.strftime("%Y.%m") if dt else "",
            "year": dt.strftime("%Y") if dt else "",
            "fullDate": dt.strftime("%Y-%m-%d") if dt else "",
            "label": (a.get("company") or "").strip(),
            "artists": names,
            "url": "https://music.163.com/album?id=%s" % aid,
            "songId": first.get("id"),
            "songName": (first.get("name") or "").strip(),
            "preview": preview,
            "sort": ts,
        })

    # 最新在前；同名合辑按时间兜底
    albums.sort(key=lambda x: (-(x["sort"] or 0), x["title"]))
    for a in albums:
        a.pop("sort", None)

    albums = apply_patches(albums)

    # ===== 防回退保护 =====
    # 网易云限流时可能只返回部分专辑（实测 11 张会掉到 6-8 张）。
    # 如果这次抓到的数量比仓库里已有的 works.js 还少，就保留旧文件、不覆盖，
    # 避免一次限流把完整快照冲成残缺版本。
    # 注：日志里曾记录过这道保护，但后来文件恢复时丢了，2026-12-05 补回。
    out_path = "static/data/works.js"
    if os.path.exists(out_path):
        try:
            old = open(out_path, encoding="utf-8").read()
            old_n = len(re.findall(r'"songId"\s*:', old))
            if old_n > len(albums):
                print("kept existing works.js: fetched %d < existing %d" % (len(albums), old_n))
                return
        except Exception:
            pass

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
