const L_ALL={"News and talk": [["AP News", "apnews.com"], ["C-SPAN", "www.c-span.org"], ["AllSides", "www.allsides.com"], ["Wisconsin Emergency Management", "wem.wi.gov"], ["The Center Square", "www.thecentersquare.com"], ["Washington Examiner", "www.washingtonexaminer.com"], ["Door County Pulse", "doorcountypulse.com"], ["EWTN News", "www.ewtnnews.com"], ["Vatican News", "www.vaticannews.va/en.html"], ["Google Trends", "trends.google.com"]], "Markets and money": [["Bureau of Labor Statistics", "www.bls.gov"], ["S&P 500 chart (FRED)", "fred.stlouisfed.org/series/SP500"], ["Federal Reserve news", "www.federalreserve.gov/newsevents.htm"], ["FRED", "fred.stlouisfed.org"], ["US Debt Clock", "www.usdebtclock.org"], ["Treasury data", "fiscaldata.treasury.gov"], ["EIA energy and gas", "www.eia.gov"], ["CME FedWatch", "www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html"]], "Military and security": [["USNI News", "news.usni.org"], ["Defense News", "www.defensenews.com"], ["Institute for the Study of War", "understandingwar.org"], ["CISA", "www.cisa.gov"]], "Flights and ships": [["Airplanes.live map", "globe.airplanes.live"], ["adsb.lol map", "adsb.lol"], ["BoatNerd Great Lakes ships", "ais.boatnerd.com"]], "Weather, water, roads": [["NWS Green Bay", "www.weather.gov/grb/"], ["Windy", "www.windy.com"], ["LightningMaps", "www.lightningmaps.org"], ["Seagull", "seagull.glos.org"], ["NOAA Marine", "www.weather.gov/grb/marine"], ["511 Wisconsin", "511wi.gov"], ["PowerOutage", "poweroutage.us"]], "Local watch": [["Maritime Museum cams", "dcmm.org/live-video-feeds/"], ["Door County scanner frequencies", "www.radioreference.com/db/browse/ctid/3066"], ["Explore.org", "explore.org"]], "Earth and disasters": [["USGS Earthquakes", "earthquake.usgs.gov"], ["Zoom Earth", "zoom.earth"], ["NASA fire map", "firms.modaps.eosdis.nasa.gov"], ["Smithsonian Volcanoes", "volcano.si.edu"], ["AirNow", "www.airnow.gov"]], "Space and sky": [["NOAA Space Weather", "www.swpc.noaa.gov"], ["Aurora Dashboard", "www.swpc.noaa.gov/communities/aurora-dashboard-experimental"], ["Space Launch Now", "spacelaunchnow.me"], ["Clear Dark Sky", "www.cleardarksky.com"], ["Stellarium", "stellarium-web.org"], ["Heavens-Above", "www.heavens-above.com"], ["NASA Picture of the Day", "apod.nasa.gov"]], "Facts and fun": [["Our World in Data", "ourworldindata.org"], ["Neal.fun", "neal.fun"], ["Radio Garden", "radio.garden"]]};
// ── Edit these lists to change the site ──
const HOME=[44.834,-87.377];
const CAMS=[["ZYKB7IqxMZ4","Ship canal, looking north"],["bUomNllBJRU","Ship canal, looking south"]];
const MORECAMS=[["🚗","Road cameras","511wi.gov"],["⛴️","Washington Island Ferry","wisferry.com"],["🗼","Cana Island causeway","iframely.net/iKKVe6w"],["⚓","Maritime Museum","dcmm.org/live-video-feeds/"],["🦉","Wildlife cams","explore.org"],["🌍","World cams","www.earthcam.com"]];
const TILES=[["✝️","Vatican News","www.vaticannews.va/en.html"],["📺","EWTN News","www.ewtnnews.com"],["⚡","Lightning map","www.lightningmaps.org"],["🔥","Fire map","firms.modaps.eosdis.nasa.gov"],["🌋","Volcanoes","volcano.si.edu"],["📻","World radio","radio.garden"],["🌠","Night sky","stellarium-web.org"],["🛰️","What flies over","www.heavens-above.com"],["🔭","Space photo of the day","apod.nasa.gov"],["💸","US Debt Clock","www.usdebtclock.org"],["📊","World in charts","ourworldindata.org"],["🕹️","Fun experiments","neal.fun"],["📈","What people search","trends.google.com"],["🔌","Power outages","poweroutage.us"],["💨","Air quality","www.airnow.gov"],["🚓","Police scanner list","www.radioreference.com/db/browse/ctid/3066"],["🚨","Wisconsin emergencies","wem.wi.gov"],["🛡️","Cyber warnings","www.cisa.gov"]];
const WINDY=(o,z=7)=>`https://embed.windy.com/embed2.html?lat=44.8&lon=-87.4&zoom=${z}&level=surface&overlay=${o}&menu=&message=true&calendar=now&type=map&location=coordinates&metricWind=mph&metricTemp=%C2%B0F`;
const SHIP=(lat,lng,z)=>`https://embed.myshiptracking.com/embed?myst_width=100%25&myst_height=600&zoom=${z}&lat=${lat}&lng=${lng}`;
const PLANE=q=>`https://adsb.lol/?${q}&hideSidebar&hideButtons`;
const MAPS={
wx:[["🌧 Rain and snow",WINDY("radar"),"Radar. Blue and green are light, yellow and red are heavy."],["☁️ Clouds",WINDY("satellite",6),"Satellite view of clouds moving."],["💨 Wind",WINDY("wind",6),"Moving lines show wind direction. Brighter color means stronger."],["🌊 Waves",WINDY("waves",7),"Wave height on the lake and bay."]],
ships:[["Great Lakes",SHIP(44.83,-87.35,7),"Ship positions from MyShipTracking. Winter is quiet on the Lakes."],["🛳 Cruise ports",SHIP(24.5,-79,6),"Florida and the Bahamas, the busiest cruise water. Cruise ships are passenger ships: the layers button shows each ship type's color."],["World",SHIP(30,-30,3),"Zoom in anywhere."]],
planes:[["Over Door County",PLANE("lat=44.83&lon=-87.38&zoom=8"),"Live aircraft from adsb.lol. An empty map means nothing is overhead."],["🎖 Military",PLANE("lat=39&lon=-95&zoom=4&filterDbFlag=military"),"Only military aircraft that are broadcasting. Some fly with tracking off."],["All US",PLANE("lat=39&lon=-95&zoom=4"),"Live aircraft from adsb.lol."]]};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const ext=(u,t,c="")=>`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const TZ="America/Chicago";
const fmt=(t,o)=>new Date(t).toLocaleString("en-US",{timeZone:TZ,...o});
const clock=t=>fmt(t,{hour:"numeric",minute:"2-digit"}),hour=t=>fmt(t,{hour:"numeric"}),md=t=>fmt(t,{month:"short",day:"numeric"});
const get=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error(r.status);return r.json()};
const safe=(f,el,msg="Not available right now. It will try again.")=>f().catch(e=>{console.warn(e);if(el&&!$(el).dataset.ok)$(el).innerHTML=`<div class="pad">${msg}</div>`});
const done=el=>$(el).dataset.ok=1;
const icon=(t,day=true)=>/thunder/i.test(t)?"⛈️":/snow|flurr|blizzard/i.test(t)?"🌨️":/sleet|ice|freezing/i.test(t)?"🧊":/rain|shower|drizzle/i.test(t)?"🌧️":/fog|haze|mist/i.test(t)?"🌫️":/mostly cloudy|overcast|^cloudy/i.test(t)?"☁️":/partly|mostly sunny|mostly clear/i.test(t)?(day?"⛅":"☁️"):/clear|sunny/i.test(t)?(day?"☀️":"🌙"):/wind/i.test(t)?"💨":"🌤️";
const isDay=()=>{const h=+fmt(Date.now(),{hour:"numeric",hourCycle:"h23"});return h>=7&&h<17};

// Weather
const NWS="https://api.weather.gov";let POINT;
const point=async()=>POINT||(POINT=(await get(`${NWS}/points/${HOME}`)).properties);
const NOW={};
function say(){const p=[];
if(NOW.wind!=null)p.push(NOW.wind<4?"The air is calm.":NOW.wind<13?"Light wind.":NOW.wind<25?"Breezy.":"Very windy.");
if(NOW.pop!=null)p.push(NOW.pop<30?"Rain or snow is unlikely in the next 3 hours.":`${NOW.pop}% chance of rain or snow in the next 3 hours.`);
if(NOW.alerts!=null)p.push(NOW.alerts?`${NOW.alerts} weather warning${NOW.alerts>1?"s":""} below.`:"No weather warnings.");
if(p.length)$("#say").textContent=p.join(" ")}
const alerts=()=>safe(async()=>{const a=(await get(`${NWS}/alerts/active?point=${HOME}`)).features;NOW.alerts=a.length;say();
const h=a.map(f=>{const p=f.properties;return`<details class="alert"><summary><b>⚠️ ${esc(p.event)}</b> · tap for details</summary><p>${esc(p.headline)}</p><p style="margin-top:8px">${esc(p.instruction||p.description||"")}</p></details>`}).join("");
$("#alerts").innerHTML=h;$("#alerts2").innerHTML=h});
const obs=()=>safe(async()=>{const st=(await get((await point()).observationStations)).features[0].properties.stationIdentifier;
const o=(await get(`${NWS}/stations/${st}/observations/latest`)).properties;
if(Date.now()-new Date(o.timestamp)>3*36e5)throw Error("old reading");
const c=o.temperature.value;if(c!=null)$("#temp").textContent=Math.round(c*9/5+32)+"°";
const sky=o.textDescription||"";$("#sky").textContent=`${sky||"Sturgeon Bay"} · ${clock(o.timestamp)}`;if(sky)$("#ic").textContent=icon(sky,isDay());
const w=o.windSpeed.value;if(w!=null){const mph=Math.round(w*.621371),d=o.windDirection.value,g=o.windGust.value;NOW.wind=mph;
const from=d==null?"":["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(d/45)%8];
$("#fwind").textContent=mph<1?"No wind":`${mph} mph wind`;$("#fwinds").textContent=(mph<1?"Flat calm.":from?`Coming from the ${from}.`:"Shifting direction.")+(g?` Gusts to ${Math.round(g*.621371)}.`:"")}say()});
const forecast=()=>safe(async()=>{const p=await point(),[d,h]=await Promise.all([get(p.forecast),get(p.forecastHourly)]);
const hs=h.properties.periods.filter(x=>new Date(x.endTime)>new Date()).slice(0,12);
NOW.pop=Math.max(0,...hs.slice(0,3).map(x=>x.probabilityOfPrecipitation?.value||0));say();
if($("#temp").textContent==="–"){$("#temp").textContent=hs[0].temperature+"°";$("#sky").textContent=hs[0].shortForecast+" · forecast";$("#ic").textContent=icon(hs[0].shortForecast,hs[0].isDaytime)}
$("#hours").innerHTML=hs.map(x=>`<div class="hr"><small>${hour(x.startTime)}</small><i>${icon(x.shortForecast,x.isDaytime)}</i><b>${x.temperature}°</b><small>${x.probabilityOfPrecipitation?.value||0}%</small></div>`).join("");
const days={};d.properties.periods.forEach(x=>{const k=x.startTime.slice(0,10),o=days[k]||(days[k]={});o[x.isDaytime?"hi":"lo"]=x});
$("#days").innerHTML=Object.entries(days).slice(0,7).map(([k,o],i)=>{const m=o.hi||o.lo;return`<div class="day"><b style="text-align:left">${i?fmt(k+"T18:00:00Z",{weekday:"short"}):"Today"}</b><i>${icon(m.shortForecast,!!o.hi)}</i><span>${esc(m.shortForecast)}</span><b>${o.hi?o.hi.temperature+"°":""} <span>${o.lo?o.lo.temperature+"°":""}</span></b></div>`}).join("")},"#hours");
const water=()=>safe(async()=>{const w=await get("https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?station=9087072&product=water_level&datum=IGLD&range=25&units=english&time_zone=gmt&format=json");
const v=w.data.filter(x=>x.v!==""),a=v[0],b=v.at(-1);if(Date.now()-new Date(b.t.replace(" ","T")+"Z")>6*36e5)throw Error("old");
const inch=Math.round((b.v-a.v)*12);$("#fwater").textContent=inch?`Water ${inch>0?"up":"down"} ${Math.abs(inch)} in.`:"Water steady";$("#fwaters").textContent="Canal level compared with yesterday."});
const sun=()=>safe(async()=>{const day=fmt(Date.now(),{year:"numeric",month:"2-digit",day:"2-digit"}).replace(/(\d+)\/(\d+)\/(\d+)/,"$3-$1-$2");
const r=(await get(`https://api.sunrise-sunset.org/json?lat=${HOME[0]}&lng=${HOME[1]}&date=${day}&formatted=0`)).results;
const age=(((Date.now()-Date.UTC(2000,0,6,18,14))/864e5)%29.530589);const moon=["New moon","Growing crescent moon","Half moon, growing","Nearly full moon","Full moon","Just past full moon","Half moon, shrinking","Thin crescent moon"][Math.round(age/29.530589*8)%8];
const set=Date.now()<new Date(r.sunset);$("#fsun").textContent=set?`Sunset ${clock(r.sunset)}`:`Sun is down`;$("#fsuns").textContent=`Sunrise ${clock(r.sunrise)}. ${moon}.`});
const space=()=>safe(async()=>{const S="https://services.swpc.noaa.gov/";
const [k,f]=await Promise.allSettled([get(S+"json/planetary_k_index_1m.json"),get(S+"json/goes/primary/xray-flares-latest.json")]);
if(k.value){const x=k.value.at(-1).kp_index,[a,b]=x>=7?["Northern lights possible!","After dark, look north, away from town lights."]:x>=5?["Small chance of northern lights","Look low in the north from a dark spot."]:["No northern lights","Space weather is quiet right now."];$("#faur").textContent=a;$("#faurs").textContent=b}
if(f.value?.[0]?.max_class){const m=f.value[0].max_class,size={A:"tiny",B:"tiny",C:"small",M:"medium",X:"huge"}[m[0]]||"";
$("#flare").textContent=`Latest burst of energy: ${m}, which is ${size}. Scale runs A, B, C, M, X, each 10 times stronger. Only M and X can disturb radio or GPS.`}});

// News and money come from news.json, rebuilt on GitHub every 30 minutes
const news=()=>safe(async()=>{const d=await get("news.json?"+Date.now());
const item=i=>`<details class="news"><summary>${esc(i.h)}</summary><div>${i.d?esc(i.d):"No summary from the publisher."}<small>${esc(i.s||"USNI News")} · ${md(i.t*1000)}, ${clock(i.t*1000)}</small>${ext(i.u,"Read the full story →")}</div></details>`;
const fresh=a=>(a||[]).filter(i=>Date.now()-i.t*1000<5*864e5);
const top=(d.items||[]).filter(i=>Date.now()-i.t*1000<48*36e5);
$("#news").innerHTML=top.map(item).join("")||`<div class="pad">Nothing serious to report. Enjoy your day.</div>`;done("#news");
$("#navy").innerHTML=fresh(d.navy).map(item).join("")||`<div class="pad">${ext("https://news.usni.org","See the latest at USNI News →")}</div>`;
const M=d.money||{};$("#money").innerHTML=["stocks","mortgage","gas","inflation"].filter(k=>M[k]&&Date.now()-new Date(M[k].date)<(k==="inflation"?80:14)*864e5).map(k=>{const m=M[k];return`<div class="card"><span>${esc(m.name)}</span><div class="big">${esc(m.value)}</div><span>${esc(m.note)}</span><span>${k==="inflation"?fmt(m.date+"T12:00:00Z",{month:"long"})+" report":"As of "+md(m.date+"T12:00:00Z")}</span></div>`}).join("")+`<div class="card wide" id="debtc"></div>`;debt()},"#news");
let DEBT;
const debt=()=>safe(async()=>{DEBT=DEBT||(await get("https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page[size]=1")).data[0];
$("#debtc").innerHTML=`<span>US national debt</span><div class="big">$${(DEBT.tot_pub_debt_out_amt/1e12).toFixed(2)} trillion</div><span>What the federal government owes. As of ${md(DEBT.record_date+"T12:00:00Z")}.</span>`});

const events=()=>safe(async()=>{const U="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/";
const [q,w,v]=await Promise.allSettled([get(U+"2.5_day.geojson"),get("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=wildfires&days=7"),get("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes&days=14")]);
const US=/Alaska|California|Nevada|Hawaii|Oklahoma|Texas|Washington|Oregon|Montana|Idaho|Utah|Wyoming|Puerto Rico|, CA$|Tennessee|Missouri|New York|Arkansas|Kansas|New Mexico|Arizona|Colorado|South Carolina|Illinois|Kentucky|Ohio|Michigan|Wisconsin|Minnesota/;
const ev=(i,t,sub,u)=>`<div class="event">${i} ${ext(u,esc(t))}<span>${esc(sub)}</span></div>`;
const out=[];
if(q.value){const big=q.value.features.filter(f=>{const p=f.properties.place||"",m=f.properties.mag;return m>=5.5||(m>=4&&US.test(p)&&!/Baja/.test(p))}).sort((a,b)=>b.properties.mag-a.properties.mag).slice(0,4);
out.push(...big.map(f=>ev("🌎",`Earthquake: ${f.properties.place}`,`Strength ${f.properties.mag.toFixed(1)} (${f.properties.mag>=6?"strong, can do serious damage":f.properties.mag>=5?"moderate, can damage weak buildings":"light, usually little damage"}) · ${md(f.properties.time)}`,f.properties.url)));
if(!big.length)out.push(`<div class="event">🌎 No strong earthquakes in the last 24 hours.</div>`)}
const link=e=>e.sources?.[0]?.url||e.link;
if(w.value){const f=w.value.events.filter(e=>!/prescribed/i.test(e.title)&&Date.now()-new Date(e.geometry.at(-1).date)<7*864e5).slice(0,3);
out.push(...f.map(e=>ev("🔥",e.title,"Wildfire reported "+md(e.geometry.at(-1).date),link(e))));if(!f.length)out.push(`<div class="event">🔥 No new wildfires reported this week.</div>`)}
if(v.value){const f=v.value.events.slice(0,3);out.push(...f.map(e=>ev("🌋",e.title,"Volcano activity, updated "+md(e.geometry.at(-1).date),link(e))));if(!f.length)out.push(`<div class="event">🌋 No new volcano reports in two weeks.</div>`)}
if(!out.length)throw Error("none");$("#events").innerHTML=out.join("");done("#events")},"#events");

let NEXT;
function tickLaunch(){if(!NEXT)return;const t=Math.max(0,Math.floor((new Date(NEXT.net)-Date.now())/1000));
$("#cd").textContent=t?`${Math.floor(t/86400)}d ${Math.floor(t/3600)%24}h ${Math.floor(t/60)%60}m ${t%60}s`:"Liftoff time"}
const launch=()=>safe(async()=>{const d=await get("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=8");
NEXT=d.results.find(x=>new Date(x.net)>new Date());const [rocket,what]=NEXT.name.split("|").map(s=>s.trim());
$("#launch").innerHTML=`<div class="big" id="cd"></div><b>${esc(rocket)}</b><div class="sub" style="margin:0">${what?"Carrying: "+esc(what)+". ":""}${esc(NEXT.pad?.location?.name)}. ${md(NEXT.net)} at ${clock(NEXT.net)}. Times often slip.</div>`;done("#launch");tickLaunch()},"#launch");
const otd=()=>safe(async()=>{const n=fmt(Date.now(),{month:"2-digit",day:"2-digit"}).split("/");const d=await get(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${n[0]}/${n[1]}`);
$("#otd").innerHTML=(d.selected.filter(x=>!/assassin|kill|massacre|bomb|execut|opened fire|dead|died|war\b/i.test(x.text))).slice(0,4).map(x=>`<div class="event"><b style="color:var(--gold)">${esc(x.year)}</b> ${esc(x.text)}</div>`).join("")+`<div class="stamp pad">Wikipedia</div>`;done("#otd")},"#otd");

// Space station
let issMap,issDot,issTimer;
async function iss(){try{const p=await get("https://api.wheretheiss.at/v1/satellites/25544");const ll=[p.latitude,p.longitude];
if(!issMap&&window.L){issMap=L.map("issmap",{zoomControl:false,dragging:false,touchZoom:false,scrollWheelZoom:false,doubleClickZoom:false}).setView(ll,2);issMap.attributionControl.setPrefix(false);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{className:"base",attribution:"© OpenStreetMap"}).addTo(issMap);issDot=L.circleMarker(ll,{radius:9,color:"#e9b95a",fillOpacity:.9}).addTo(issMap)}
issDot?.setLatLng(ll);issMap?.setView(ll,2,{animate:false});
const r=Math.PI/180,[a,b]=HOME,h=Math.sin((p.latitude-a)*r/2)**2+Math.cos(a*r)*Math.cos(p.latitude*r)*Math.sin((p.longitude-b)*r/2)**2;
const mi=Math.round(7918*Math.asin(Math.sqrt(h)));
$("#isstext").innerHTML=`<b>${mi.toLocaleString()} miles from Sturgeon Bay</b><div class="sub" style="margin:0">${Math.round(p.altitude*.621371)} miles up, moving ${Math.round(p.velocity*.621371).toLocaleString()} mph. It circles the Earth about every 90 minutes.</div>`}
catch{if(!issMap)$("#isstext").textContent="Position not available right now."}}

// Pictures that refresh
function pictures(){const t=Math.floor(Date.now()/3e5);$("#kgrb").src=`https://radar.weather.gov/ridge/standard/KGRB_loop.gif?${t}`;
if(location.hash==="#explore"){$("#sun").src=`https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_0193.jpg?${t}`;$("#earth").src=`https://cdn.star.nesdis.noaa.gov/GOES19/ABI/FD/GEOCOLOR/678x678.jpg?${t}`}}

// Static pieces
$("#cams").innerHTML=CAMS.map(([id,n])=>`<div class="card"><iframe class="vid" data-src="https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&rel=0" title="${n}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><div class="cap"><b>${n}</b><span class="live">LIVE</span></div></div>`).join("");
const tile=([i,n,u])=>ext("https://"+u,`<i>${i}</i>${n}`,"tile");
$("#morecams").innerHTML=MORECAMS.map(tile).join("");$("#tiles").innerHTML=TILES.map(tile).join("");
$("#all").innerHTML=Object.entries(L_ALL).map(([k,v])=>`<h3>${esc(k)}</h3>${v.map(([n,u])=>ext("https://"+u,esc(n))).join("")}`).join("");
$("#surprise").onclick=()=>window.open("https://"+TILES[Math.floor(Math.random()*TILES.length)][2],"_blank","noopener");
$$(".chips").forEach(c=>{const id=c.dataset.for;c.innerHTML=MAPS[id].map((m,i)=>`<button type="button" data-i="${i}">${m[0]}</button>`).join("");
c.onclick=e=>{const b=e.target.closest("button");if(b)pick(id,+b.dataset.i)}});
const PICK={wx:0,ships:0,planes:0};
function pick(id,i){PICK[id]=i;const m=MAPS[id][i],f=$("#"+id);if(f.getAttribute("src")!==m[1])f.src=m[1];$("#"+id+"note").textContent=m[2];$$(`[data-for="${id}"] button`).forEach((b,j)=>b.classList.toggle("on",i===j))}
$("#share").onclick=async()=>{const d={title:"The Watchtower",text:"Live Door County weather, cameras, ships and news.",url:"https://mattfoxdc.github.io/watchtower/"};
try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);$("#share").textContent="Link copied"}}catch{}};

function show(){const id=["home","weather","watch","explore"].includes(location.hash.slice(1))?location.hash.slice(1):"home";
$$("section").forEach(s=>s.classList.toggle("on",s.id===id));$$("nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+id));
// videos play only while Home is open
$$("#cams iframe").forEach(f=>{if(id==="home"){if(!f.getAttribute("src"))f.src=f.dataset.src}else f.removeAttribute("src")});
if(id==="weather")pick("wx",PICK.wx);
if(id==="watch"){pick("ships",PICK.ships);pick("planes",PICK.planes)}
clearInterval(issTimer);if(id==="explore"){pictures();iss().then(()=>issMap?.invalidateSize());issTimer=setInterval(()=>document.hidden||iss(),5000)}
scrollTo(0,0)}
addEventListener("hashchange",show);show();
const tick=()=>$("#clock").textContent=fmt(Date.now(),{weekday:"long",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})+" Door County time";
const every=(min,...f)=>{f.forEach(x=>x());setInterval(()=>document.hidden||f.forEach(x=>x()),min*6e4)};
tick();setInterval(tick,15000);setInterval(tickLaunch,1000);
pictures();setInterval(pictures,3e5);
every(5,alerts,obs,water,space);every(15,news,events);every(30,forecast,sun);every(360,launch,otd);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){alerts();obs();news()}});
