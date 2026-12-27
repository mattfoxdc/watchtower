// ── Edit these lists to change the site ──
const HOME=[44.834,-87.377];
// [YouTube id, name]. Add or remove a line to change the cameras.
const CAMS=[["ZYKB7IqxMZ4","Sturgeon Bay canal, north"],["bUomNllBJRU","Sturgeon Bay canal, south"],["UmiLYeh8-r8","Washington Island ferry"],["Zot8ShPuuKg","Northport Pier, camera 1"],["TXQcLxneF5A","Northport Pier, camera 2"],["aznpm4poXp4","Gills Rock dock"],["iKZtz27o6ns","Ephraim harbor"],["yUZ01qLCNfo","Ephraim, Edgewater view"],["HaxnYyI7YvI","Goats on the roof, Sister Bay"]];
const FAR=[["K-zknhNgt7Y","St. Peter's Square, Vatican"],["ESNa1vdHcYY","Lourdes grotto, France"],["qx7gry390YA","Niagara Falls"],["yuIm1V7Ne7I","Waterhole, Namibia"],["eQ_foBERmzA","Jellyfish, Monterey Bay Aquarium"],["L6eG4ahJc_Q","Trains, Fort Madison, Iowa"],["tj4knR4r1UU","Earth from the space station"]];
const NASA=["-7rurBIgjgw","Space station, NASA live"];
const WINDY=(o,z=7)=>`https://embed.windy.com/embed2.html?lat=44.8&lon=-87.4&zoom=${z}&level=surface&overlay=${o}&menu=&message=true&calendar=now&type=map&location=coordinates&metricWind=mph&metricTemp=%C2%B0F`;
const SHIP=(lat,lng,z)=>`https://embed.myshiptracking.com/embed?myst_width=100%25&myst_height=600&zoom=${z}&lat=${lat}&lng=${lng}`;
const AIR=(lat,lon,z)=>`https://avioadsb.org/embed/map?lat=${lat}&lon=${lon}&zoom=${z}&style=dark&theme=dark&accent=e9b95a`;
const BOLT="https://map.blitzortung.org/index.php?interactive=1&NavigationControl=0&FullScreenControl=0&Cookies=0&InfoDiv=0&MenuButtonDiv=1&ScaleControl=0&LightningRangeValue=6&LightningStriking=1&MapStyle=3&MapStyleRangeValue=0&Advertisment=0#5/44.8/-87.4";
const MAPS={
wx:[["🌧 Rain and snow",WINDY("radar"),"Radar. Blue and green are light, yellow and red are heavy."],["☁️ Clouds",WINDY("satellite",6),"Satellite view of clouds."],["💨 Wind",WINDY("wind",6),"Moving lines show wind direction. Brighter means stronger."],["🌊 Waves",WINDY("waves",7),"Wave height on the lake and bay."],["⚡ Lightning",BOLT,"Strikes as they happen, from Blitzortung.org. Quiet in winter."]],
ships:[["Great Lakes",SHIP(44.83,-87.35,7),"Ship positions from MyShipTracking. Winter is quiet on the Lakes."],["🛳 Cruise ports",SHIP(24.5,-79,6),"Florida and the Bahamas. Cruise ships are passenger ships: the layers button shows their color."],["World",SHIP(30,-30,3),"Zoom in anywhere."]],
planes:[["Near Door County",AIR(44.83,-87.38,7),"Live aircraft from AvioADSB."],["All US",AIR(39,-95,4),"Live aircraft from AvioADSB."],["Europe",AIR(48,10,4),"Live aircraft from AvioADSB."],["🎖 Military","mil","Military aircraft that are broadcasting. Some fly with tracking off."]]};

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
if(NOW.wind!=null)p.push(NOW.wind<4?"Calm.":NOW.wind<13?"Light wind.":NOW.wind<25?"Breezy.":"Very windy.");
if(NOW.pop!=null)p.push(NOW.pop<30?"Dry for 3 hours.":`${NOW.pop}% chance of rain or snow within 3 hours.`);
if(NOW.alerts!=null)p.push(NOW.alerts?`${NOW.alerts} weather warning${NOW.alerts>1?"s":""} below.`:"No warnings.");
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
function spark(h){if(!h||h.length<2)return"";const lo=Math.min(...h),r=Math.max(...h)-lo||1,pts=h.map((v,i)=>`${(i*200/(h.length-1)).toFixed(1)},${(42-(v-lo)/r*38).toFixed(1)}`).join(" ");
return`<svg class="spark" viewBox="0 0 200 46" preserveAspectRatio="none"><polygon fill="#e9b95a22" points="0,46 ${pts} 200,46"/><polyline fill="none" stroke="#e9b95a" stroke-width="2" vector-effect="non-scaling-stroke" points="${pts}"/></svg>`}
const item=(i,tag)=>`<details class="news"><summary>${esc(i.h)}</summary><div>${i.d?esc(i.d):""}<small>${esc(i.s||"USNI News")}${i.n>1?` · covered by ${i.n} newsrooms`:""} · ${md(i.t*1000)}, ${clock(i.t*1000)}</small>${ext(i.u,"Read the full story →")}</div></details>`;
function list(el,a,hours,empty){const f=(a||[]).filter(i=>Date.now()-i.t*1000<hours*36e5);$(el).innerHTML=f.map(i=>item(i)).join("")||`<div class="pad">${empty}</div>`;done(el)}
const news=()=>safe(async()=>{const d=await get("news.json?"+Date.now());
list("#news",d.top,48,"No major stories right now.");list("#navy",d.navy,120,"No new reports this week.");list("#faith",d.faith,72,"Nothing new today.");list("#local",d.local,168,"Nothing new from Door County.");const L0=$("#local");L0.hidden=L0.previousElementSibling.hidden=!L0.querySelector("details");
list("#mnews",d.market,72,"No market news right now.");list("#biz",d.biz,168,"Nothing new that affects owners.");
STORMS=d.storms||[];HL.sp=d.money?.stocks;drawHL();
const M=d.money||{};$("#cards").innerHTML=["mortgage","gas","inflation"].filter(k=>M[k]&&Date.now()-new Date(M[k].date)<(k==="inflation"?80:14)*864e5).map(k=>{const m=M[k];return`<div class="card"><span>${esc(m.name)}</span><div class="big">${esc(m.value)}</div>${spark(m.hist)}<span>${esc(m.note)}</span><span>${k==="inflation"?fmt(m.date+"T12:00:00Z",{month:"long"})+" report":"As of "+md(m.date+"T12:00:00Z")}</span></div>`}).join("")},"#news");

// Debt clock: official Treasury totals, ticking at the recent average pace
let DEBT,RATE=0;
const debt=()=>safe(async()=>{const a=(await get("https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page[size]=120")).data;
const v=x=>+x.tot_pub_debt_out_amt,t=x=>Date.parse(x.record_date+"T21:00:00Z"),n=a[0],o=a.at(-1);DEBT={v:v(n),t:t(n)};RATE=Math.max(0,(v(n)-v(o))/(t(n)-t(o)));
drawHL();$("#debtc").innerHTML=`<div class="debt" id="debtn"></div><span class="sub">Estimate, ticking at the average pace of the past six months. Last official total: $${(v(n)/1e12).toFixed(2)} trillion on ${md(n.record_date+"T12:00:00Z")}.</span>${spark(a.map(x=>v(x)/1e12).reverse())}<span class="sub">About $${(RATE*864e5/1e9).toFixed(1)} billion more each day.</span>`;done("#debtc");tickDebt()},"#debtc");
function tickDebt(){const e=$("#debtn");if(e&&DEBT)e.textContent="$"+Math.round(DEBT.v+RATE*Math.max(0,Date.now()-DEBT.t)).toLocaleString("en-US")}
setInterval(()=>{if(location.hash==="#money"&&!document.hidden)tickDebt()},100);

// Live markets (TradingView's free widget)
const MARKET="https://s.tradingview.com/embed-widget/market-overview/?locale=en#"+encodeURIComponent(JSON.stringify({colorTheme:"dark",isTransparent:true,showChart:true,dateRange:"1D",width:"100%",height:"100%",tabs:[{title:"Markets",symbols:[["FOREXCOM:SPXUSD","S&P 500"],["FOREXCOM:DJI","Dow"],["FOREXCOM:NSXUSD","Nasdaq 100"],["FOREXCOM:US2000","Small companies"],["TVC:USOIL","Oil"],["TVC:GOLD","Gold"]].map(([s,d])=>({s,d}))}]}));

// Big storms, nationwide
let STORMS=[];
const KINDS=[[/Hurricane|Typhoon/,"🌀"],[/Tropical Storm|Storm Surge/,"🌀"],[/Tornado/,"🌪️"],[/Blizzard/,"❄️"],[/Ice Storm/,"🧊"],[/Winter Storm/,"🌨️"],[/Extreme (Cold|Heat)/,"🌡️"],[/Severe Thunderstorm/,"⛈️"],[/Flash Flood/,"🌊"],[/High Wind/,"💨"],[/^Flood Warning/,"🌊"]];
const STATES=new Set("AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC PR".split(" "));
const storms=(el="#storms")=>safe(async()=>{const a=(await get(`${NWS}/alerts/active?status=actual&severity=Extreme,Severe`)).features.map(f=>f.properties);const g={};
a.forEach(p=>{const k=KINDS.findIndex(x=>x[0].test(p.event));if(k<0)return;const o=g[p.event]||(g[p.event]={k,n:0,st:new Set(),p});o.n++;(p.geocode?.UGC||[]).forEach(u=>STATES.has(u.slice(0,2))&&u[2]&&o.st.add(u.slice(0,2)))});
const named=STORMS.map(s=>`<div class="event">🌀 <b>${esc(s.name)}</b><span>${esc(s.kind)}, winds ${esc(s.wind)} mph</span></div>`).join("");
const rows=Object.entries(g).filter(x=>x[1].st.size).sort((x,y)=>x[1].k-y[1].k).slice(0,7).map(([e,o])=>`<details class="news"><summary>${KINDS[o.k][1]} ${esc(e)}: ${[...o.st].sort().slice(0,8).join(", ")}${o.st.size>8?" +"+(o.st.size-8):""}</summary><div>${esc(o.p.headline)}<small>${o.n} alert${o.n>1?"s":""} of this kind. One example shown.</small>${esc((o.p.description||"").slice(0,400))}…</div></details>`).join("");
if(el==="#tlist"&&TRACKERS[TR][2]!=="storms")return;$(el).innerHTML=named+rows||`<div class="pad">No major storm warnings in the US right now.</div>`;done(el)},el);

// SpaceX Starlink satellites, positions worked out on this phone from CelesTrak orbit data
let SATS=[],slmap,slcv,slTimer,slAt=0;
async function tle(){const U="https://celestrak.org/NORAD/elements/gp.php?GROUP=starlink&FORMAT=tle";const box=await caches?.open("orbits").catch(()=>null);const old=await box?.match(U);
if(old&&Date.now()-+old.headers.get("x-at")<12*36e5)return old.text();
try{const r=await fetch(U,{signal:AbortSignal.timeout(40000)});if(!r.ok)throw Error(r.status);const t=await r.text();await box?.put(U,new Response(t,{headers:{"x-at":Date.now()}}));return t}catch(e){if(old)return old.text();throw e}}
function drawSats(){if(!slmap||!SATS.length||!window.satellite)return;const size=slmap.getSize(),px=window.devicePixelRatio||1;slcv.width=size.x*px;slcv.height=size.y*px;slcv.style.width=size.x+"px";slcv.style.height=size.y+"px";
const c=slcv.getContext("2d");c.scale(px,px);c.fillStyle="#e9b95a";const now=new Date(),gm=satellite.gstime(now),me={latitude:satellite.degreesToRadians(HOME[0]),longitude:satellite.degreesToRadians(HOME[1]),height:.18};let up=0,all=0;
for(const s of SATS){const p=satellite.propagate(s,now).position;if(!p)continue;const g=satellite.eciToGeodetic(p,gm);if(isNaN(g.latitude))continue;all++;
if(satellite.ecfToLookAngles(me,satellite.eciToEcf(p,gm)).elevation>.436)up++;
const q=slmap.latLngToContainerPoint([satellite.degreesLat(g.latitude),satellite.degreesLong(g.longitude)]);if(q.x>0&&q.y>0&&q.x<size.x&&q.y<size.y)c.fillRect(q.x-1,q.y-1,2.4,2.4)}
const home=slmap.latLngToContainerPoint(HOME);c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();c.arc(home.x,home.y,6,0,7);c.stroke();
$("#sltext").innerHTML=`<b>${up} are high over Door County right now</b><div class="sub" style="margin:0">${all.toLocaleString()} in orbit on the map. The white ring is home.</div>`}
async function starlink(){if(!window.L)return;if(!slmap){slmap=dark("slmap",HOME,3);slcv=document.createElement("canvas");slcv.style.cssText="position:absolute;left:0;top:0;z-index:450;pointer-events:none";$("#slmap").appendChild(slcv);slmap.on("move zoom resize",drawSats)}slmap.invalidateSize();
if(!SATS.length||Date.now()-slAt>12*36e5){try{const l=(await tle()).split("\n").map(x=>x.trim()).filter(Boolean);const a=[];for(let i=0;i+2<l.length;i+=3)a.push(satellite.twoline2satrec(l[i+1],l[i+2]));if(a.length){SATS=a;slAt=Date.now()}}catch(e){console.warn(e);$("#sltext").textContent="Satellite data is not available right now. It will try again.";return}}
drawSats()}

// Northern lights, from NOAA's one-hour model
let aurmap,aurdots;
const aurora=()=>safe(async()=>{if(!aurmap){aurmap=dark("aurmap",[60,-95],2);aurdots=L.layerGroup().addTo(aurmap);L.circleMarker(HOME,{radius:6,color:"#fff",fillOpacity:0}).addTo(aurmap)}aurmap.invalidateSize();
const d=await get("https://services.swpc.noaa.gov/json/ovation_aurora_latest.json"),r=L.canvas();aurdots.clearLayers();
d.coordinates.forEach(([lon,lat,v])=>{if(v>=8&&lat>0&&lon%2===0)L.circleMarker([lat,lon>180?lon-360:lon],{renderer:r,radius:3,stroke:false,fillColor:v>=50?"#ff6b5e":v>=25?"#e9e95a":"#4be08a",fillOpacity:.55}).addTo(aurdots)})},null);

// Dark maps drawn by this page
const dark=(id,c,z,o={})=>{const m=L.map(id,{scrollWheelZoom:false,...o}).setView(c,z);m.attributionControl.setPrefix(false);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{className:"base",attribution:"© OpenStreetMap"}).addTo(m);return m};
let rmap,rframes=[],ri=0;
const radar=()=>safe(async()=>{const d=await get("https://api.rainviewer.com/public/weather-maps.json");
if(!rmap){rmap=dark("radar",HOME,6);L.circleMarker(HOME,{radius:6,color:"#e9b95a",fillOpacity:1}).addTo(rmap)}
rframes.forEach(f=>f.layer.remove());
rframes=d.radar.past.slice(-12).map(f=>({time:f.time*1000,layer:L.tileLayer(`${d.host}${f.path}/256/{z}/{x}/{y}/2/1_1.png`,{opacity:0,maxNativeZoom:7,attribution:"RainViewer"}).addTo(rmap)}))},null);
setInterval(()=>{if(!rframes.length||document.hidden)return;rframes[ri%rframes.length]?.layer.setOpacity(0);ri=(ri+1)%rframes.length;const f=rframes[ri];f.layer.setOpacity(.75);$("#rtime").textContent="Radar · "+clock(f.time)},600);

// ── Highlights: the most interesting facts right now ──
var HL={};
function drawHL(){const r=[],add=(icon,title,sub,to,tr)=>r.push(`<a class="event" href="#${to}"${tr!=null?` data-tr="${tr}"`:""}><i>${icon}</i><b>${title}</b><span>${sub}</span></a>`);
if(HL.storm)add("🌨️",esc(HL.storm[0]),esc(HL.storm[1]),"weather");
if(HL.quake){const p=HL.quake.properties;add("🌎",`${p.mag.toFixed(1)} earthquake`,`${esc(p.place)} · ${md(p.time)}, ${clock(p.time)}`,"track",0)}
if(HL.fire){const p=HL.fire.properties;add("🔥",`${esc(p.IncidentName)} fire, ${esc((p.POOState||"").slice(3))}`,`${Math.round(p.IncidentSize).toLocaleString()} acres${p.PercentContained!=null?`, ${p.PercentContained}% contained`:""}`,"track",1)}
if(HL.volc?.length)add("🌋",`${HL.volc.length} US volcano${HL.volc.length>1?"es":""} on alert`,esc(HL.volc.map(v=>v.volcano_name_appended.replace(/ Volcano$/,"")).join(", ")),"track",2);
if(NEXT){const [rk,what]=NEXT.name.split("|").map(x=>x.trim());add("🚀",`Launch: ${esc(what||rk)}`,`${md(NEXT.net)} at ${clock(NEXT.net)} · ${esc(rk)}`,"space")}
if(HL.sp&&Date.now()-new Date(HL.sp.date)<6*864e5)add("📈",`S&P 500: ${esc(HL.sp.value)}`,`${esc(HL.sp.note.replace(/^.*companies\. /,"").replace(/\.$/,""))} · close of ${md(HL.sp.date+"T12:00:00Z")}`,"money");
if(DEBT)add("💵",`US debt: $${((DEBT.v+RATE*Math.max(0,Date.now()-DEBT.t))/1e12).toFixed(2)} trillion`,`About $${(RATE*864e5/1e9).toFixed(1)} billion more each day (estimate)`,"money");
if(r.length){$("#hl").innerHTML=r.join("");done("#hl")}}
const highlights=()=>safe(async()=>{const [q,f,v,a]=await Promise.allSettled([get("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson"),
get("https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations_Current/FeatureServer/0/query?where=IncidentTypeCategory%3D%27WF%27&outFields=IncidentName,IncidentSize,PercentContained,POOState,FireDiscoveryDateTime&orderByFields=FireDiscoveryDateTime%20DESC&resultRecordCount=2000&f=geojson"),
get("https://volcanoes.usgs.gov/hans-public/api/volcano/getCapElevated"),get(`${NWS}/alerts/active?status=actual&severity=Extreme,Severe`)]);
if(q.value)HL.quake=q.value.features.sort((x,y)=>y.properties.mag-x.properties.mag)[0];
if(f.value)HL.fire=f.value.features.filter(x=>x.properties.IncidentSize>=100&&(x.properties.PercentContained??0)<100&&Date.now()-x.properties.FireDiscoveryDateTime<21*864e5).sort((x,y)=>y.properties.IncidentSize-x.properties.IncidentSize)[0];
if(v.value)HL.volc=v.value;
if(a.value){const g={};a.value.features.map(x=>x.properties).forEach(p=>{const k=KINDS.findIndex(x=>x[0].test(p.event));if(k<0)return;const o=g[p.event]||(g[p.event]={k,st:new Set()});(p.geocode?.UGC||[]).forEach(u=>STATES.has(u.slice(0,2))&&u[2]&&o.st.add(u.slice(0,2)))});
const t=Object.entries(g).filter(x=>x[1].st.size).sort((x,y)=>x[1].k-y[1].k)[0];HL.storm=t&&[t[0],[...t[1].st].sort().slice(0,8).join(", ")]}
drawHL()},null);
$("#hl").onclick=e=>{const a=e.target.closest("[data-tr]");if(a)TR=+a.dataset.tr};

// ── Trackers: add a line to add a button ──
const USMAP=WINDY("radar",3).replace("lat=44.8&lon=-87.4","lat=39&lon=-95");
const TRACKERS=[
["🌎","Earthquakes","quakes","Past week. Bigger means stronger."],
["🔥","Wildfires","fires","US fires. Bigger means larger."],
["🌋","Volcanoes","volcanoes","US alerts and recent world activity."],
["🌀","Storms","storms","Radar and official warnings."],
["💻","Cyber attacks","https://livethreatmap.radware.com/","One security firm's view. Decline the cookie box."],
["☄️","Asteroids","https://eyes.nasa.gov/apps/asteroids/#/watch","NASA: next five close passes."],
["🌫️","Smoke and air",WINDY("pm2p5",3).replace("lat=44.8&lon=-87.4","lat=45&lon=-95"),"Orange and red: unhealthy air."],
["🌬️","Wind globe","https://earth.nullschool.net/#current/wind/surface/level/orthographic=-87,44,500","Live global wind. Drag to spin."]];
let TR=0,tmap,tdots,trSeq=0;
const row=(t,sub)=>`<div class="event">${t}<span>${sub}</span></div>`;
const dot=(ll,size,color,html)=>L.marker(ll,{icon:L.divIcon({className:"",iconSize:[size,size],html:`<div class="pulse" style="width:${size}px;height:${size}px;--c:${color}"></div>`})}).bindPopup(html).addTo(tdots);
const DRAW={
async quakes(){const f=(await get("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson")).features.filter(x=>x.properties.mag>=4.5);return{view:[[25,-60],1],
dots:f.map(x=>[[x.geometry.coordinates[1],x.geometry.coordinates[0]],Math.round((x.properties.mag-3)*5),"#ff6b5e",`Strength ${x.properties.mag.toFixed(1)}<br>${esc(x.properties.place)}<br>${md(x.properties.time)}`]),
list:f.sort((a,b)=>b.properties.mag-a.properties.mag).slice(0,5).map(x=>row(`<b>${x.properties.mag.toFixed(1)}</b> · ${esc(x.properties.place)}`,`${md(x.properties.time)} · ${x.properties.mag>=7?"major":x.properties.mag>=6?"strong":"moderate"}`))}},
async fires(){const d=await get("https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations_Current/FeatureServer/0/query?where=IncidentTypeCategory%3D%27WF%27&outFields=IncidentName,IncidentSize,PercentContained,POOState,FireDiscoveryDateTime&orderByFields=FireDiscoveryDateTime%20DESC&resultRecordCount=2000&f=geojson");
const f=d.features.filter(x=>x.geometry&&x.properties.IncidentSize>=10&&Date.now()-x.properties.FireDiscoveryDateTime<21*864e5);const info=p=>`${Math.round(p.IncidentSize).toLocaleString()} acres${p.PercentContained!=null?`, ${p.PercentContained}% contained`:""} · ${esc((p.POOState||"").slice(3))} · started ${md(p.FireDiscoveryDateTime)}`;
return{view:[[38,-96],3],dots:f.map(x=>[[x.geometry.coordinates[1],x.geometry.coordinates[0]],Math.min(30,10+Math.sqrt(x.properties.IncidentSize)/4),"#ff9f43",`<b>${esc(x.properties.IncidentName)} fire</b><br>${info(x.properties)}`]),
list:f.sort((a,b)=>b.properties.IncidentSize-a.properties.IncidentSize).slice(0,5).map(x=>row(`<b>${esc(x.properties.IncidentName)}</b>`,info(x.properties))),empty:"No US fires over 10 acres started in the past three weeks."}},
async volcanoes(){const [u,e]=await Promise.allSettled([get("https://volcanoes.usgs.gov/hans-public/api/volcano/getCapElevated"),get("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes&days=30")]);if(!u.value&&!e.value)throw Error("none");
const dots=[],list=[];(u.value||[]).forEach(v=>{const c=v.color_code==="RED"?"#ff6b5e":v.color_code==="ORANGE"?"#ff9f43":"#e9e95a",lv={WARNING:"Warning: eruption under way or coming",WATCH:"Watch: elevated unrest or a small eruption",ADVISORY:"Advisory: restless"}[v.alert_level]||v.alert_level;
dots.push([[v.latitude,v.longitude],14,c,`<b>${esc(v.volcano_name_appended)}</b><br>${esc(lv)}`]);list.push(row(`<b>${esc(v.volcano_name_appended)}</b>`,esc(lv)))});
(e.value?.events||[]).forEach(v=>{const g=v.geometry.at(-1);if(!g||Date.now()-new Date(g.date)>21*864e5)return;dots.push([[g.coordinates[1],g.coordinates[0]],12,"#c792ea",`${esc(v.title)}<br>${md(g.date)}`]);list.push(row(`<b>${esc(v.title)}</b>`,"Activity reported "+md(g.date)))});
return{view:[[30,-120],1],dots,list:list.slice(0,6),empty:"No volcano alerts right now."}}};
async function tracker(i){TR=i;const seq=++trSeq,[,name,kind,note]=TRACKERS[i],web=kind.startsWith("http"),radar=kind==="storms",f=$("#tframe"),m=$("#tmap"),list=$("#tlist");
$$("#tbtns button").forEach((b,j)=>b.classList.toggle("on",i===j));$("#tnote").textContent=note;$("#tview").dataset.title=name;
f.hidden=!(web||radar);m.hidden=web||radar;list.innerHTML="";delete list.dataset.ok;
if(web||radar){const src=radar?USMAP:kind;if(f.getAttribute("src")!==src)f.src=src;if(radar)storms("#tlist");return}
if(!window.L)return;if(!tmap){tmap=dark("tmap",[25,-60],1);tdots=L.layerGroup().addTo(tmap)}tmap.invalidateSize();tdots.clearLayers();list.innerHTML=row("Loading…","");
try{const r=await DRAW[kind]();if(seq!==trSeq)return;tmap.setView(...r.view);tdots.clearLayers();r.dots.forEach(d=>dot(...d));list.innerHTML=r.list.join("")||row(r.empty||"Nothing to report.","")}
catch(e){console.warn(e);if(seq===trSeq)list.innerHTML=row("Not available right now.","Tap the button to try again.")}}
$("#tbtns").innerHTML=TRACKERS.map((t,i)=>`<button type="button" data-i="${i}"><i>${t[0]}</i>${t[1]}</button>`).join("");
$("#tbtns").onclick=e=>{const b=e.target.closest("button");if(b)tracker(+b.dataset.i)};

let NEXT;
function tickLaunch(){const e=$("#cd");if(!NEXT||!e)return;const t=Math.max(0,Math.floor((new Date(NEXT.net)-Date.now())/1000));
e.textContent=t?`${Math.floor(t/86400)}d ${Math.floor(t/3600)%24}h ${Math.floor(t/60)%60}m ${t%60}s`:"Liftoff time"}
const WHY={"Communications":"More internet and phone coverage from space, including rural areas.","Earth Science":"Better data on weather, land and water.","Government/Top Secret":"A government mission. Details are not public.","Navigation":"Keeps GPS-style maps and timing accurate.","Resupply":"Carries food and gear to people living in space.","Human Exploration":"People are on board.","Planetary Science":"A trip to study another world.","Astrophysics":"A telescope or probe to study deep space.","Lunar Exploration":"Part of the race back to the Moon.","Test Flight":"A test of a new rocket or system. Failure is possible."};
const launch=()=>safe(async()=>{const d=await get("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
const up=d.results.filter(x=>new Date(x.net)>new Date()).slice(0,3);if(!up.length)throw Error("none");NEXT=up[0];drawHL();
$("#launch").innerHTML=up.map((x,i)=>{const [rocket,what]=x.name.split("|").map(s=>s.trim()),m=x.mission||{},about=(m.description||"").match(/[^.]+\.(\s|$)/g)?.slice(0,2).join("")||m.description||"";
return`<div class="launch">${i?"":'<div class="big" id="cd"></div>'}<b>${esc(what||rocket)}</b><div class="sub" style="margin:0">${esc(rocket)} · ${md(x.net)} at ${clock(x.net)} · ${esc(x.pad?.location?.name)}</div>${about?`<p>${esc(about)}</p>`:""}${WHY[m.type]?`<p class="why">Why it matters: ${WHY[m.type]}</p>`:""}</div>`}).join("");done("#launch");tickLaunch()},"#launch");
const otd=()=>safe(async()=>{const n=fmt(Date.now(),{month:"2-digit",day:"2-digit"}).split("/");const d=await get(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${n[0]}/${n[1]}`);
$("#otd").innerHTML=(d.selected.filter(x=>!/assassin|kill|massacre|bomb|execut|opened fire|dead|died|death|murder|war\b/i.test(x.text))).slice(0,4).map(x=>`<div class="event"><b style="color:var(--gold)">${esc(x.year)}</b> ${esc(x.text)}</div>`).join("")+`<div class="stamp pad">Wikipedia</div>`;done("#otd")},"#otd");

// Space station
let issMap,issDot,issTimer;
async function iss(){try{const p=await get("https://api.wheretheiss.at/v1/satellites/25544");const ll=[p.latitude,p.longitude];
if(!issMap&&window.L){issMap=dark("issmap",ll,2);issDot=L.circleMarker(ll,{radius:9,color:"#e9b95a",fillOpacity:.9}).addTo(issMap)}
issDot?.setLatLng(ll);if(!$("#issmap").closest(".tv"))issMap?.setView(ll,issMap.getZoom(),{animate:false});
const r=Math.PI/180,[a,b]=HOME,h=Math.sin((p.latitude-a)*r/2)**2+Math.cos(a*r)*Math.cos(p.latitude*r)*Math.sin((p.longitude-b)*r/2)**2;
const mi=Math.round(7918*Math.asin(Math.sqrt(h)));
$("#isstext").innerHTML=`<b>${mi.toLocaleString()} miles from Sturgeon Bay</b><div class="sub" style="margin:0">${Math.round(p.altitude*.621371)} miles up, moving ${Math.round(p.velocity*.621371).toLocaleString()} mph. It circles the Earth about every 90 minutes.</div>`}
catch{if(!issMap)$("#isstext").textContent="Position not available right now."}}

// Pictures that refresh
function pictures(){const t=Math.floor(Date.now()/3e5),set=(id,u)=>$(id).src=`${u}?${t}`;
if(location.hash==="#space"){set("#sun","https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_0193.jpg");set("#earth","https://cdn.star.nesdis.noaa.gov/GOES19/ABI/FD/GEOCOLOR/678x678.jpg")}
if(location.hash==="#weather")set("#wpc","https://www.wpc.ncep.noaa.gov/noaa/noaad1.gif")}

// Videos load when on screen and stop when scrolled away, to spare phone data
const eye=new IntersectionObserver(es=>es.forEach(e=>{const b=e.target,f=b.querySelector("iframe");
if(e.isIntersecting&&!f)b.innerHTML=`<iframe src="https://www.youtube.com/embed/${b.dataset.v}?autoplay=1&mute=1&playsinline=1&rel=0" title="${esc(b.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
else if(!e.isIntersecting&&f)f.remove()}),{rootMargin:"120px"});
const cam=([id,n])=>`<div class="cam view" data-v="${id}" title="${esc(n)}" style="background-image:url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)"></div>`;
const camcard=c=>`<div class="card">${cam(c)}<div class="cap"><b>${esc(c[1])}</b><button class="big-btn" data-big="${esc(c[1])}" aria-label="Full screen">⛶</button></div></div>`;
$("#herocam").innerHTML=cam(CAMS[0])+`<div class="cap"><b>${esc(CAMS[0][1])}</b><button class="big-btn" data-big="${esc(CAMS[0][1])}" aria-label="Full screen">⛶</button></div>`;$("#camlist").innerHTML=CAMS.map(camcard).join("");$("#farlist").innerHTML=FAR.map(camcard).join("");$("#nasa").innerHTML=camcard(NASA);
$$(".cam").forEach(c=>eye.observe(c));

// Military aircraft, drawn here. The free feed allows 100 looks a day, so refresh gently.
let milmap,mildots,milAt=0;
async function military(){if(!milmap){milmap=dark("milmap",[39,-95],3);mildots=L.layerGroup().addTo(milmap)}milmap.invalidateSize();
if(Date.now()-milAt<12e4)return;milAt=Date.now();
try{const d=await get("https://avioadsb.org/v1/mil");const a=(d.ac||[]).filter(x=>x.lat!=null);mildots.clearLayers();
a.forEach(x=>L.marker([x.lat,x.lon],{icon:L.divIcon({className:"plane",iconSize:[20,20],html:`<div style="transform:rotate(${+x.track||0}deg)">▲</div>`})}).bindPopup(`<b>${esc(x.flight||x.r||x.hex)}</b><br>${esc(x.desc||x.t||"Military aircraft")}<br>${x.alt_baro==="ground"?"On the ground":x.alt_baro!=null?(+x.alt_baro).toLocaleString()+" feet up":""}`).addTo(mildots));
$("#planesnote").textContent=`${a.length} military aircraft broadcasting worldwide at ${clock(Date.now())}. Data: AvioADSB.`}
catch{milAt=0;$("#planesnote").textContent="The free military feed is at its daily limit for your network, or is down. Try again later."}}
setInterval(()=>{if(!document.hidden&&location.hash==="#track"&&PICK.planes===3)military()},12e4);

// Buttons
$$(".chips").forEach(c=>{const id=c.dataset.for;c.innerHTML=MAPS[id].map((m,i)=>`<button type="button" data-i="${i}">${m[0]}</button>`).join("");
c.onclick=e=>{const b=e.target.closest("button");if(b)pick(id,+b.dataset.i)}});
const PICK={wx:0,ships:0,planes:0};
function pick(id,i){PICK[id]=i;const m=MAPS[id][i],f=$("#"+id),mil=m[1]==="mil";if(id==="planes"){f.hidden=mil;$("#milmap").hidden=!mil}if(!mil&&f.getAttribute("src")!==m[1])f.src=m[1];$("#"+id+"note").textContent=m[2];if(mil){milAt=0;military()}$$(`[data-for="${id}"] button`).forEach((b,j)=>b.classList.toggle("on",i===j))}
$("#share").onclick=async()=>{const d={title:"The Watchtower",text:"Live Door County weather, cameras, ships and news.",url:"https://mattfoxdc.github.io/watchtower/"};
try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);$("#share").textContent="Link copied"}}catch{}};

// Big screen: maps wait behind a tap so the page scrolls freely
$$(".view[data-tap]").forEach(v=>v.insertAdjacentHTML("beforeend",`<button type="button" class="shield" aria-label="Open ${v.dataset.title} full screen"><span>⛶ Tap to explore</span></button>`));
let BIG,lock,backY=0;
async function open_(v,title){if(BIG)return;BIG=v;backY=scrollY;v.parentElement.style.minHeight=v.parentElement.offsetHeight+"px";v.classList.add("tv");document.body.classList.add("watching");$("#bar").hidden=false;$("#bartitle").textContent=title;history.pushState({tv:1},"");dispatchEvent(new Event("resize"));try{lock=await navigator.wakeLock?.request("screen")}catch{}}
function shut(){if(!BIG)return;const v=BIG;BIG=null;v.classList.remove("tv");document.body.classList.remove("watching");$("#bar").hidden=true;v.parentElement.style.minHeight="";scrollTo(0,backY);lock?.release().catch(()=>{});dispatchEvent(new Event("resize"))}
document.addEventListener("click",e=>{const sh=e.target.closest(".shield"),b=e.target.closest("[data-big]");
if(sh){const v=sh.parentElement,id=v.querySelector("iframe,.map:not([hidden])")?.id;open_(v,v.dataset.title)}
if(b){const card=b.closest(".card");open_(card.querySelector(".view"),b.dataset.big)}});
$("#close").onclick=()=>history.back();addEventListener("popstate",shut);

const TABS=["home","cams","track","weather","money","space"];
let slT;
function show(){const id=TABS.includes(location.hash.slice(1))?location.hash.slice(1):"home";shut();
$$("section").forEach(s=>s.classList.toggle("on",s.id===id));$$("nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+id));
scrollTo(0,0);clearInterval(issTimer);clearInterval(slT);
const load=(el,src)=>{const f=$(el);if(!f.getAttribute("src"))f.src=src};
if(id==="home")setTimeout(()=>rmap?.invalidateSize(),50);
if(id==="track"){pick("ships",PICK.ships);pick("planes",PICK.planes);tracker(TR)}
if(id==="weather"){pick("wx",PICK.wx);load("#uswx",WINDY("radar",3).replace("lat=44.8&lon=-87.4","lat=39&lon=-95"));storms();pictures();aurora()}
if(id==="money"){load("#market",MARKET);tickDebt()}
if(id==="space"){load("#stars",$("#stars").dataset.src);load("#solar",$("#solar").dataset.src);pictures();iss().then(()=>issMap?.invalidateSize());issTimer=setInterval(()=>document.hidden||iss(),5000);starlink();slT=setInterval(()=>document.hidden||drawSats(),3000)}}
addEventListener("hashchange",show);show();
const tick=()=>$("#clock").textContent=fmt(Date.now(),{weekday:"long",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})+" Door County time";
const every=(min,...f)=>{f.forEach(x=>x());setInterval(()=>document.hidden||f.forEach(x=>x()),min*6e4)};
tick();setInterval(tick,15000);setInterval(tickLaunch,1000);
setInterval(pictures,3e5);
every(5,alerts,obs,water,space,radar);every(15,news,highlights);every(30,forecast,sun,debt);every(360,launch,otd);
setInterval(()=>{if(!document.hidden&&location.hash==="#weather")storms()},6e5);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){alerts();obs();news()}});
