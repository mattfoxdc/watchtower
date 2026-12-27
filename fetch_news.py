import html, json, re, time, datetime, urllib.request, email.utils, xml.etree.ElementTree as ET, os, sys
# Center and right outlets plus major wire-style newsrooms. Order = which headline is shown first.
GENERAL = [
 ("The Hill","https://thehill.com/news/feed/"),
 ("NewsNation","https://www.newsnationnow.com/feed/"),
 ("CBS News","https://www.cbsnews.com/latest/rss/main"),
 ("ABC News","https://abcnews.go.com/abcnews/topstories"),
 ("PBS News","https://www.pbs.org/newshour/feeds/rss/headlines"),
 ("BBC","https://feeds.bbci.co.uk/news/world/rss.xml"),
 ("Washington Examiner","https://www.washingtonexaminer.com/feed"),
]
CATHOLIC = [
 ("EWTN News","https://www.ewtnnews.com/rss"),
 ("Vatican News","https://www.vaticannews.va/en.rss.xml"),
 ("OSV News","https://www.osvnews.com/feed/"),
 ("Crux","https://cruxnow.com/feed"),
]
BUSINESS = [
 ("The Hill","https://thehill.com/business/feed/"),
 ("MarketWatch","https://feeds.content.dowjones.io/public/rss/mw_topstories"),
 ("CBS MoneyWatch","https://www.cbsnews.com/latest/rss/moneywatch"),
 ("ABC News","https://abcnews.go.com/abcnews/moneyheadlines"),
]
# A headline must match to count as critical. Edit these words to tune the list.
CRITICAL = r"\b(declares? war|act of war|invasion|invades?|airstrikes?|missiles?|nuclear|terror\w*|mass shooting|shooting|assassinat\w*|killed|dead|dies|explosion|hijack\w*|cyberattack|blackout|outage|evacuat\w*|emergency|tornado|hurricane|earthquake|tsunami|eruption|wildfire|blizzard|outbreak|recall|plane crash|train derail\w*|shutdown|rate (cut|hike)|market (crash|plunge)|stocks? (plunge|sink|tumble)|supreme court (rules|strikes|upholds)|conclave|encyclical|missing)\b"
SKIP = r"/opinion|/op-ed|/commentary|/editorial|/sports|/entertainment"
SOFT = r"\b(review|recipe|concert|festival|years ago|obituar\w*|horoscope|wordle|how to|best deals|gift guide|photos of|watch:|quiz|national security experts|transcript|analysis|explainer|face the nation|I|I\u2019m|I'm|my|here\u2019s why|here's why|why history|should you|dateline tracker|don\u2019t worry|don't worry|another story|you)\b"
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
if os.environ.get("GITHUB_EVENT_NAME") == "schedule":
    try:
        if time.time() - json.load(open("news.json"))["built"] < 27*60: sys.exit(0)
    except (OSError, KeyError, ValueError):
        pass

def read(name, url, hours):
    out = []
    try:
        for it in ET.fromstring(fetch(url)).findall(".//item"):
            try:
                h = html.unescape(it.findtext("title").strip()); u = it.findtext("link").strip()
                t = email.utils.parsedate_to_datetime(it.findtext("pubDate").strip()).timestamp()
            except Exception:
                continue
            if time.time() - t > hours*3600 or re.search(SKIP, u) or re.search(SOFT, h, re.I): continue
            out.append({"s": name, "h": h, "u": u, "t": int(t), "d": summary(it.findtext("description"))})
        print("ok", name, len(out))
    except Exception as e:
        print("FAILED", name, e)
    return out
STOP = set("this that with from after over says said will have been were their about amid into more than what when where which while could would news live update today year years first last people trump president house state states".split())
def words(h): return {w[:6] for w in re.findall(r"[a-z]+", h.lower()) if len(w) > 3 and w not in STOP}
def alike(a, b):
    n = len(a & b)
    return n >= 2 and n >= 0.34 * min(len(a), len(b))

# What you need to know: stories that several newsrooms are covering at once
pool = [i for name, url in GENERAL for i in read(name, url, 30)]
clusters = []
for i in sorted(pool, key=lambda i: -i["t"]):
    w = words(i["h"])
    for c in clusters:
        if alike(w, c["w"]): c["items"].append(i); break
    else:
        clusters.append({"w": w, "items": [i]})
ORDER = [n for n, _ in GENERAL]
def rank(c): return (len({i["s"] for i in c["items"]}), bool(re.search(CRITICAL, c["items"][0]["h"], re.I)), c["items"][0]["t"])
top = []
for c in sorted(clusters, key=rank, reverse=True):
    n, critical, _ = rank(c)
    if n < 2 and not critical: continue
    pick = min(c["items"], key=lambda i: (i["h"].endswith("?"), ORDER.index(i["s"])))
    top.append(dict(pick, n=n))
    if len(top) == 4: break

def group(feeds, hours, count, must=None, per=3):
    out, seen = [], []
    for name, url in feeds:
        k = 0
        for i in read(name, url, hours):
            w = words(i["h"])
            if k == per or i["h"].endswith("?") or (must and not re.search(must, i["h"], re.I)) or any(alike(w, x) for x in seen): continue
            seen.append(w); out.append(i); k += 1
    return sorted(out, key=lambda i: -i["t"])[:count]
try: old = json.load(open("news.json"))
except Exception: old = {}
navy = group([("USNI News","https://news.usni.org/feed"), ("Defense News","https://www.defensenews.com/arc/outboundfeeds/rss/?outputType=xml")], 120, 2, per=1)
navy = [i for i in navy if not re.search(r"\bPulse\b", i["h"])]
# Catholic news: things that happened, not reflections or features
NOT_NEWS = r"\?|full text|analysis|commentary|reflection|homily|angelus|explainer|roundup|history|how |why |christmas message|in 2026|of 2026|expresses gratitude"
NEWSY = r"\b(attack\w*|mobs?|kill\w*|court|rul\w+|judge|laws?|bill|bans?|vote\w*|government|police|arrest\w*|dies|died|appoint\w*|names|named|elect\w*|announc\w*|clos\w+|open\w*|bishops?|cardinal|archbishop|diocese|archdiocese|vatican|missiles?|persecut\w*|vandal\w*|torn|fire|shooting|abortion|schools?|approv\w*|reject\w*|visit\w*|sign\w*)\b"
pool = [i for name, url in CATHOLIC for i in read(name, url, 72) if re.search(NEWSY, i["h"], re.I) and not re.search(NOT_NEWS, i["h"], re.I)]
faith, seen, per = [], [], {}
for i in sorted(pool, key=lambda i: -i["t"]):
    w = words(i["h"])
    if per.get(i["s"], 0) == 2 or any(alike(w, x) for x in seen): continue
    seen.append(w); per[i["s"]] = per.get(i["s"], 0) + 1; faith.append(i)
    if len(faith) == 6: break

# Door County: every free local story from the past week
LOCAL_OUT = r"obituar|legacy|year in review|maxpreps|basketball|hockey|wrestling|volleyball|curiosities|topside|in pop culture|new year.?s|things to do|ways to|real estate|for sale|press.?gazette|advocate|wiscnews|letter to|column|the cool down|expresses gratitude"
local, seen = [], []
pool = read("Door County Pulse", "https://doorcountypulse.com/category/news/feed/", 168)
for i in read("", "https://news.google.com/rss/search?q=%22Door+County%22+OR+%22Sturgeon+Bay%22+when:7d&hl=en-US&gl=US&ceid=US:en", 168):
    h, _, src = i["h"].rpartition(" - ")
    if h: pool.append(dict(i, h=h, s=src, d=""))
for i in sorted(pool, key=lambda i: -i["t"]):
    w = words(i["h"])
    if re.search(LOCAL_OUT, i["h"] + " " + i["s"], re.I) or any(alike(w, x) for x in seen): continue
    seen.append(w); local.append(i)
    if len(local) == 12: break

market = group(BUSINESS, 72, 5, r"\b(stocks?|markets?|fed|federal reserve|dow|s&p|nasdaq|rates?|inflation|jobs|economy|oil|gdp|tariffs?|earnings|treasury|bitcoin)\b", per=2)
biz = group(BUSINESS + [("Small Biz Trends","https://smallbiztrends.com/feed")], 168, 5, r"\b(small business\w*|SBA|tariffs?|tax(es)?|interest rates?|rate (cut|hike)|lending|loans?|hiring|jobs report|unemployment|minimum wage|overtime|labor|employers?|workers|layoffs|consumer spending|retail sales|bankruptc\w+|fed|federal reserve|inflation|mortgage rate|job market|job security|prices|retailers|diesel)\b", per=2)
biz = [i for i in biz if i["h"] not in {m["h"] for m in market}]

# Named Atlantic and Pacific storms (empty outside the season)
storms = []
try:
    for s in json.loads(fetch("https://www.nhc.noaa.gov/CurrentStorms.json"))["activeStorms"]:
        storms.append({"name": s["name"], "kind": {"HU":"Hurricane","TS":"Tropical storm","TD":"Tropical depression"}.get(s["classification"], "Storm"), "wind": str(round(int(s["intensity"]) * 1.15078))})
except Exception as e:
    print("FAILED storms", e)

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

json.dump({"built": int(time.time()), "top": top, "navy": navy, "faith": faith, "local": local, "market": market, "biz": biz, "storms": storms, "money": money}, open("news.json", "w"))
