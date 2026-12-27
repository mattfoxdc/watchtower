import json, re, time, urllib.request, email.utils, xml.etree.ElementTree as ET
FEEDS = [
 ("The Hill, center","https://thehill.com/news/feed/"),
 ("NewsNation, center","https://www.newsnationnow.com/feed/"),
 ("Washington Examiner, lean right","https://www.washingtonexaminer.com/feed"),
 ("The Center Square, lean right","https://www.thecentersquare.com/search/?f=rss&t=article&c=wisconsin&l=20&s=start_time&sd=desc"),
 ("USNI News","https://news.usni.org/feed"),
 ("Defense News","https://www.defensenews.com/arc/outboundfeeds/rss/?outputType=xml"),
 ("EWTN News","https://www.ewtnnews.com/rss"),
 ("Vatican News","https://www.vaticannews.va/en.rss.xml"),
 ("Door County Pulse","https://doorcountypulse.com/feed/"),
]
# A headline must match to count as critical. Edit these words to tune the list.
CRITICAL = r"\b(declares? war|act of war|invasion|invades?|airstrikes?|missiles?|nuclear|terror\w*|mass shooting|shooting|assassinat\w*|killed|dead|dies|explosion|hijack\w*|cyberattack|blackout|outage|evacuat\w*|emergency|tornado|hurricane|earthquake|tsunami|eruption|wildfire|blizzard|outbreak|recall|plane crash|train derail\w*|shutdown|rate (cut|hike)|market (crash|plunge)|stocks? (plunge|sink|tumble)|supreme court (rules|strikes|upholds)|conclave|encyclical|missing)\b"
SKIP = r"/opinion|/op-ed|/commentary|/editorial|/sports|/entertainment"
LOCAL_SKIP = r"\b(review|recipe|concert|festival|years ago|history|obituar\w*)\b"
items, seen = [], set()
for s, url in FEEDS:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (news reader)"})
        root = ET.fromstring(urllib.request.urlopen(req, timeout=30).read())
        n = 0
        for it in root.findall(".//item"):
            h, u = it.findtext("title").strip(), it.findtext("link").strip()
            t = email.utils.parsedate_to_datetime(it.findtext("pubDate")).timestamp()
            if time.time() - t > 36*3600 or re.search(SKIP, u) or re.search(LOCAL_SKIP, h, re.I): continue
            pat = CRITICAL + (r"|\b(fire|crash)\b" if s == "Door County Pulse" else "")
            if h.endswith("?") or not re.search(pat, h, re.I) or h.lower() in seen: continue
            seen.add(h.lower()); items.append({"s": s, "h": h, "u": u, "t": int(t)}); n += 1
            if n == 2: break
        print("ok", s, n)
    except Exception as e:
        print("FAILED", s, e)
items.sort(key=lambda i: -i["t"])
def words(h): return {w for w in re.findall(r"[a-z]+", h.lower()) if len(w) > 3}
kept = []
for i in items:  # drop near-duplicate headlines about the same event
    if not any(len(words(i["h"]) & words(k["h"])) >= 0.5 * max(1, min(len(words(i["h"])), len(words(k["h"])))) for k in kept):
        kept.append(i)
json.dump({"built": int(time.time()), "items": kept[:8]}, open("news.json", "w"))
