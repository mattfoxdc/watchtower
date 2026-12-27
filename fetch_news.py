import html, json, re, time, datetime, urllib.request, email.utils, xml.etree.ElementTree as ET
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
def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (news reader)"})
    return urllib.request.urlopen(req, timeout=30).read()
def summary(raw):  # short publisher summary only, never the full article
    t = html.unescape(re.sub(r"<[^>]+>", " ", html.unescape(raw or "")))
    t = re.sub(r"The post .*? appeared first.*$", "", " ".join(t.split()))
    if len(t) <= 220: return t
    cut = t[:220]
    end = cut.rfind(". ")
    return cut[:end+1] if end > 80 else cut.rsplit(" ", 1)[0] + "…"
items, seen = [], set()
for s, url in FEEDS:
    try:
        root = ET.fromstring(fetch(url))
        n = 0
        for it in root.findall(".//item"):
            h, u = it.findtext("title").strip(), it.findtext("link").strip()
            t = email.utils.parsedate_to_datetime(it.findtext("pubDate")).timestamp()
            if time.time() - t > 36*3600 or re.search(SKIP, u) or re.search(LOCAL_SKIP, h, re.I): continue
            pat = CRITICAL + (r"|\b(fire|crash)\b" if s == "Door County Pulse" else "")
            if h.endswith("?") or not re.search(pat, h, re.I) or h.lower() in seen: continue
            seen.add(h.lower()); items.append({"s": s, "h": h, "u": u, "t": int(t), "d": summary(it.findtext("description"))}); n += 1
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
try: old = json.load(open("news.json"))
except Exception: old = {}

navy = old.get("navy", [])
try:
    root = ET.fromstring(fetch("https://news.usni.org/feed"))
    navy = [{"h": it.findtext("title").strip(), "u": it.findtext("link").strip(),
             "t": int(email.utils.parsedate_to_datetime(it.findtext("pubDate")).timestamp()),
             "d": summary(it.findtext("description"))} for it in root.findall(".//item")[:4]]
except Exception as e:
    print("FAILED navy", e)

def fred(series, days):
    start = datetime.date.today() - datetime.timedelta(days=days)
    # FRED stalls on custom user agents, so send the default one
    text = urllib.request.urlopen(f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={series}&cosd={start}", timeout=30).read().decode()
    rows = [l.split(",") for l in text.strip().splitlines()[1:]]
    return [(d, float(v)) for d, v in rows if v not in ("", ".")]
def moved(x): return "Up" if x > 0 else "Down"
def money_card(key):
    def card(name, value, note, date, hist): return {"name": name, "value": value, "note": note, "date": date, "hist": [round(x, 3) for x in hist]}
    if key == "stocks":
        r = fred("SP500", 120); (d, v), p = r[-1], r[-2][1]
        x = (v/p - 1) * 100
        return card("Stock market", f"{v:,.0f}", f"S&P 500, the 500 biggest US companies. {moved(x)} {abs(x):.1f}% from the day before.", d, [x for _, x in r])
    if key == "mortgage":
        r = fred("MORTGAGE30US", 370); (d, v), p = r[-1], r[-2][1]
        note = "Same as last week." if v == p else f"{moved(v-p)} {abs(v-p):.2f} from last week."
        return card("Home loan rate", f"{v:.2f}%", "Average 30-year mortgage. " + note, d, [x for _, x in r])
    if key == "gas":
        r = fred("GASREGMWW", 370); (d, v), p = r[-1], r[-2][1]
        c = round((v-p) * 100)
        note = "Same as last week." if c == 0 else f"{moved(c)} {abs(c)}¢ from last week."
        return card("Gas, Midwest", f"${v:.2f}", "Regular, per gallon. " + note, d, [x for _, x in r])
    r = fred("CPIAUCNS", 800); d, v = r[-1]; by = dict(r)
    ago = lambda day: str(int(day[:4]) - 1) + day[4:]
    hist = [(by[k]/by[ago(k)] - 1) * 100 for k, _ in r if ago(k) in by]
    return card("Inflation", f"{hist[-1]:.1f}%", "How much prices rose over one year. Comes out monthly.", d, hist)
money = old.get("money", {})
for key in ("stocks", "mortgage", "gas", "inflation"):
    try: money[key] = money_card(key)
    except Exception as e: print("FAILED", key, e)

json.dump({"built": int(time.time()), "items": kept[:8], "navy": navy, "money": money}, open("news.json", "w"))
