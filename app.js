// ── Edit these lists to change the site ──
const HOME=[44.834,-87.377];
// [YouTube id, name]. Add or remove a line to change the cameras.
const CAMS=[["ZYKB7IqxMZ4","Sturgeon Bay canal, north"],["bUomNllBJRU","Sturgeon Bay canal, south"],["iKZtz27o6ns","Ephraim harbor"],["yUZ01qLCNfo","Ephraim, Edgewater view"],["HaxnYyI7YvI","Goats on the roof, Sister Bay"],["aznpm4poXp4","Gills Rock dock"],["Zot8ShPuuKg","Northport Pier, camera 1"],["TXQcLxneF5A","Northport Pier, camera 2"],["UmiLYeh8-r8","Washington Island ferry"]];
const GROUPS={faithcams:[["wDaaOGgAFu0","Marytown, St. Maximilian Kolbe Shrine, Libertyville, IL"],["K-zknhNgt7Y","St. Peter's Square, Vatican"],["ESNa1vdHcYY","Lourdes grotto, France"]]};
const NASA=["-7rurBIgjgw","Space station, NASA live"];
const WINDY=(o,z=7)=>`https://embed.windy.com/embed2.html?lat=44.8&lon=-87.4&zoom=${z}&level=surface&overlay=${o}&menu=&message=true&calendar=now&type=map&location=coordinates&metricWind=mph&metricTemp=%C2%B0F`;
const SHIP=(lat,lng,z)=>`https://embed.myshiptracking.com/embed?myst_width=100%25&myst_height=600&zoom=${z}&lat=${lat}&lng=${lng}`;
const AIR=(lat,lon,z)=>`https://avioadsb.org/embed/map?lat=${lat}&lon=${lon}&zoom=${z}&style=dark&theme=dark&accent=e9b95a`;
const BOLT="https://map.blitzortung.org/index.php?interactive=1&NavigationControl=0&FullScreenControl=0&Cookies=0&InfoDiv=0&MenuButtonDiv=1&ScaleControl=0&LightningRangeValue=6&LightningStriking=1&MapStyle=3&MapStyleRangeValue=0&Advertisment=0#5/44.8/-87.4";
const MAPS={
wx:[["Rain and snow",WINDY("radar"),"Radar. Blue and green are light, yellow and red are heavy."],["All US",WINDY("radar",3).replace("lat=44.8&lon=-87.4","lat=39&lon=-95"),"Radar for the whole country."],["Clouds",WINDY("satellite",6),"Satellite view of clouds."],["Wind",WINDY("wind",6),"Moving lines show wind direction. Brighter means stronger."],["Waves",WINDY("waves",7),"Wave height on the lake and bay."],["Lightning",BOLT,"Strikes as they happen, from Blitzortung.org. Quiet in winter."],["Smoke and air",WINDY("pm2p5",3).replace("lat=44.8&lon=-87.4","lat=45&lon=-95"),"Orange and red: unhealthy air."],["Wind globe","https://earth.nullschool.net/#current/wind/surface/level/orthographic=-87,44,500","Live global wind. Drag to spin."]],
ships:[["Great Lakes",SHIP(44.83,-87.35,7),"Ship positions from MyShipTracking. Winter is quiet on the Lakes."],["Cruise ports",SHIP(24.5,-79,6),"Florida and the Bahamas. Cruise ships are passenger ships: the layers button shows their color."],["World",SHIP(30,-30,3),"Zoom in anywhere."]],
planes:[["Near Door County",AIR(44.83,-87.38,7),"Live aircraft from AvioADSB."],["All US",AIR(39,-95,4),"Live aircraft from AvioADSB."],["Europe",AIR(48,10,4),"Live aircraft from AvioADSB."],["Military","mil","Military aircraft that are broadcasting. Some fly with tracking off."]]};

// One matching icon set (Lucide, ISC license)
const GLYPH={"🌁": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\" /> <path d=\"M16 17H7\" /> <path d=\"M17 21H9\" />", "☀️": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "🌙": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "⛅": "<path d=\"M12 2v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"M20 12h2\" /> <path d=\"m19.07 4.93-1.41 1.41\" /> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\" /> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6\" />", "🌤️": "<path d=\"M12 2v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"M20 12h2\" /> <path d=\"m19.07 4.93-1.41 1.41\" /> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\" /> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6\" />", "☁️": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\" />", "⛈️": "<path d=\"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973\" /> <path d=\"m13 12-3 5h4l-3 5\" />", "🌨️": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\" /> <path d=\"M8 15h.01\" /> <path d=\"M8 19h.01\" /> <path d=\"M12 17h.01\" /> <path d=\"M12 21h.01\" /> <path d=\"M16 15h.01\" /> <path d=\"M16 19h.01\" />", "❄️": "<path d=\"m10 20-1.25-2.5L6 18\" /> <path d=\"M10 4 8.75 6.5 6 6\" /> <path d=\"m14 20 1.25-2.5L18 18\" /> <path d=\"m14 4 1.25 2.5L18 6\" /> <path d=\"m17 21-3-6h-4\" /> <path d=\"m17 3-3 6 1.5 3\" /> <path d=\"M2 12h6.5L10 9\" /> <path d=\"m20 10-1.5 2 1.5 2\" /> <path d=\"M22 12h-6.5L14 15\" /> <path d=\"m4 10 1.5 2L4 14\" /> <path d=\"m7 21 3-6-1.5-3\" /> <path d=\"m7 3 3 6h4\" />", "🧊": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\" /> <path d=\"M16 14v2\" /> <path d=\"M8 14v2\" /> <path d=\"M16 20h.01\" /> <path d=\"M8 20h.01\" /> <path d=\"M12 16v2\" /> <path d=\"M12 22h.01\" />", "🌧️": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\" /> <path d=\"M16 14v6\" /> <path d=\"M8 14v6\" /> <path d=\"M12 16v6\" />", "🌫️": "<path d=\"m5.2 6.2 1.4 1.4\" /> <path d=\"M2 13h2\" /> <path d=\"M20 13h2\" /> <path d=\"m17.4 7.6 1.4-1.4\" /> <path d=\"M22 17H2\" /> <path d=\"M22 21H2\" /> <path d=\"M16 13a4 4 0 0 0-8 0\" /> <path d=\"M12 5V2.5\" />", "💨": "<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\" /> <path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\" /> <path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\" />", "🌬️": "<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\" /> <path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\" /> <path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\" />", "🌀": "<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" />", "🌪️": "<path d=\"M21 4H3\" /> <path d=\"M18 8H6\" /> <path d=\"M19 12H9\" /> <path d=\"M16 16h-6\" /> <path d=\"M11 20H9\" />", "🌡️": "<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0\" />", "🌊": "<path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\" />", "🌎": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />", "🔥": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />", "🌋": "<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />", "💻": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"M12 8v4\" /> <path d=\"M12 16h.01\" />", "☄️": "<path d=\"M20.341 6.484A10 10 0 0 1 10.266 21.85\" /> <path d=\"M3.659 17.516A10 10 0 0 1 13.74 2.152\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" /> <circle cx=\"19\" cy=\"5\" r=\"2\" /> <circle cx=\"5\" cy=\"19\" r=\"2\" />", "🚀": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" /> <path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\" /> <path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\" /> <path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\" />", "📈": "<path d=\"M16 7h6v6\" /> <path d=\"m22 7-8.5 8.5-5-5L2 17\" />", "💵": "<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />", "⚠️": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />", "🌅": "<path d=\"M12 9V3\" /> <path d=\"m15 6-3 3-3-3\" /> <path d=\"M16 17a4 4 0 0 0-8 0\" /> <path d=\"m19.07 9.93-1.41 1.41\" /> <path d=\"M2 17h2\" /> <path d=\"M20 17h2\" /> <path d=\"M22 21H2\" /> <path d=\"m4.93 9.93 1.41 1.41\" />", "🌌": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />", "⛶": "<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" /> <path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" /> <path d=\"M3 16v3a2 2 0 0 0 2 2h3\" /> <path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />", "🗼": "<path d=\"M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z\" /> <path d=\"M8 13v9\" /> <path d=\"M16 22v-9\" /> <path d=\"m9 6 1 7\" /> <path d=\"m15 6-1 7\" /> <path d=\"M12 6V2\" /> <path d=\"M13 2h-2\" />"};
const ico=e=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${GLYPH[e]||GLYPH["⛅"]}</svg>`;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const ext=(u,t,c="")=>`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const TZ="America/Chicago";
const fmt=(t,o)=>new Date(t).toLocaleString("en-US",{timeZone:TZ,...o});
const clock=t=>fmt(t,{hour:"numeric",minute:"2-digit"}),hour=t=>fmt(t,{hour:"numeric"}),md=t=>fmt(t,{month:"short",day:"numeric"});
const get=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error(r.status);return r.json()};
const safe=(f,el,msg="Not available right now. It will try again.")=>f().catch(e=>{console.warn(e);if(el&&!$(el).dataset.ok)$(el).innerHTML=`<div class="pad">${msg}</div>`});
const done=el=>$(el).dataset.ok=1;
const icon=(t,day=true)=>/thunder/i.test(t)?"⛈️":/snow|flurr|blizzard/i.test(t)?"🌨️":/sleet|ice|freezing/i.test(t)?"🧊":/rain|shower|drizzle/i.test(t)?"🌧️":/fog|haze|mist/i.test(t)?"🌁":/mostly cloudy|overcast|^cloudy/i.test(t)?"☁️":!day&&/mostly clear/i.test(t)?"🌙":/partly|mostly sunny|mostly clear/i.test(t)?(day?"⛅":"☁️"):/clear|sunny/i.test(t)?(day?"☀️":"🌙"):/wind/i.test(t)?"💨":"🌤️";
let SUN;
const isDay=()=>{if(SUN)return Date.now()>SUN[0]&&Date.now()<SUN[1];const h=+fmt(Date.now(),{hour:"numeric",hourCycle:"h23"});return h>=7&&h<17};

// Weather
const NWS="https://api.weather.gov";let POINT;
const point=async()=>POINT||(POINT=(await get(`${NWS}/points/${HOME}`)).properties);
const NOW={},TON={};
function tonight(){const e=$("#tonight");if(e)e.innerHTML=[TON.sky].filter(Boolean).map(x=>`<div class="event">${x}</div>`).join("")||`<div class="pad">Checking…</div>`}
function say(){const e=$("#say");e.hidden=!NOW.alerts;e.textContent=NOW.alerts?`${NOW.alerts} weather warning${NOW.alerts>1?"s":""} below.`:""}
const alerts=()=>safe(async()=>{const a=(await get(`${NWS}/alerts/active?point=${HOME}`)).features;NOW.alerts=a.length;say();
const h=a.map(f=>{const p=f.properties;return`<details class="alert"><summary><b>${ico("⚠️")} ${esc(p.event)}</b> · tap for details</summary><p>${esc(p.headline)}</p><p style="margin-top:8px">${esc(p.instruction||p.description||"")}</p></details>`}).join("");
$("#alerts").innerHTML=h;$("#alerts2").innerHTML=h});
const obs=()=>safe(async()=>{const st=(await get((await point()).observationStations)).features[0].properties.stationIdentifier;
const o=(await get(`${NWS}/stations/${st}/observations/latest`)).properties;
if(Date.now()-new Date(o.timestamp)>3*36e5)throw Error("old reading");
const c=o.temperature.value;if(c!=null){$("#temp").textContent=Math.round(c*9/5+32)+"°";NOW.temp=1}
const sky=o.textDescription||"";$("#sky").textContent=sky||"Sturgeon Bay";if(sky)$("#ic").innerHTML=ico(icon(sky,isDay()));
const w=o.windSpeed.value;if(w!=null){const mph=Math.round(w*.621371),d=o.windDirection.value,g=o.windGust.value;NOW.wind=mph;
const from=d==null?"":["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(d/45)%8];
$("#wind").textContent=mph<1?"No wind":`${from?from[0].toUpperCase()+from.slice(1)+" ":""}${mph} mph${g?`, gusts ${Math.round(g*.621371)}`:""}`}say()});
const forecast=()=>safe(async()=>{const p=await point(),[d,h]=await Promise.all([get(p.forecast),get(p.forecastHourly)]);
const hs=h.properties.periods.filter(x=>new Date(x.endTime)>new Date()).slice(0,12);
const nt=hs.find(x=>!x.isDaytime);if(nt){TON.sky=/sunny|clear/i.test(nt.shortForecast)&&!/mostly cloudy/i.test(nt.shortForecast)?"Clear enough for stars.":`${nt.shortForecast} this evening.`;tonight()}
const L=hs[4];if(L){$("#later").textContent=`In 4 hours, ${hour(L.startTime)}`;$("#temp2").textContent=L.temperature+"°";$("#ic2").innerHTML=ico(icon(L.shortForecast,L.isDaytime));$("#sky2").textContent=L.shortForecast;$("#wind2").textContent=/^0 /.test(L.windSpeed)?"No wind":`${L.windDirection||""} ${L.windSpeed||""}`;$("#pop2").textContent=`${L.probabilityOfPrecipitation?.value||0}% rain or snow`}
$("#pop").textContent=`${hs[0].probabilityOfPrecipitation?.value||0}% rain or snow`;if($("#wind").textContent==="–")$("#wind").textContent=`${hs[0].windDirection||""} ${hs[0].windSpeed||""}`;
NOW.pop=Math.max(0,...hs.slice(0,3).map(x=>x.probabilityOfPrecipitation?.value||0));say();
if($("#temp").textContent==="–"){$("#temp").textContent=hs[0].temperature+"°";$("#sky").textContent=hs[0].shortForecast+" · forecast";$("#ic").innerHTML=ico(icon(hs[0].shortForecast,hs[0].isDaytime))}
$("#hours").innerHTML=hs.map(x=>`<div class="hr"><small>${hour(x.startTime)}</small><i>${ico(icon(x.shortForecast,x.isDaytime))}</i><b>${x.temperature}°</b><small>${x.probabilityOfPrecipitation?.value||0}%</small></div>`).join("");
const days={};d.properties.periods.forEach(x=>{const k=x.startTime.slice(0,10),o=days[k]||(days[k]={});o[x.isDaytime?"hi":"lo"]=x});
$("#days").innerHTML=Object.entries(days).slice(0,7).map(([k,o],i)=>{if(!i&&+fmt(Date.now(),{hour:"numeric",hourCycle:"h23"})>=16&&o.lo)o={lo:o.lo};const m=o.hi||o.lo;return`<div class="day"><b style="text-align:left">${i?fmt(k+"T18:00:00Z",{weekday:"short"}):o.hi?"Today":"Tonight"}</b><i>${ico(icon(m.shortForecast,!!o.hi))}</i><span>${esc(m.shortForecast)}</span><b>${o.hi?o.hi.temperature+"°":""} <span>${o.lo?o.lo.temperature+"°":""}</span></b></div>`}).join("")},"#hours");
const water=()=>safe(async()=>{const w=await get("https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?station=9087072&product=water_level&datum=IGLD&range=25&units=english&time_zone=gmt&format=json");
const v=w.data.filter(x=>x.v!==""),a=v[0],b=v.at(-1);if(Date.now()-new Date(b.t.replace(" ","T")+"Z")>6*36e5)throw Error("old");
const inch=Math.round((b.v-a.v)*12);$("#fwater").textContent=inch?`Water ${inch>0?"up":"down"} ${Math.abs(inch)} in.`:"Water steady";$("#fwaters").textContent="Canal level compared with yesterday."});
const sun=()=>safe(async()=>{const day=fmt(Date.now(),{year:"numeric",month:"2-digit",day:"2-digit"}).replace(/(\d+)\/(\d+)\/(\d+)/,"$3-$1-$2");
const r=(await get(`https://api.sunrise-sunset.org/json?lat=${HOME[0]}&lng=${HOME[1]}&date=${day}&formatted=0`)).results;
const age=(((Date.now()-Date.UTC(2000,0,6,18,14))/864e5)%29.530589);const moon=["New moon","Growing crescent moon","Half moon, growing","Nearly full moon","Full moon","Just past full moon","Half moon, shrinking","Thin crescent moon"][Math.round(age/29.530589*8)%8];
SUN=[+new Date(r.sunrise),+new Date(r.sunset)];if(!isDay()&&/clear|sunny/i.test($("#sky").textContent))$("#ic").innerHTML=ico("🌙");const set=Date.now()<new Date(r.sunset);$("#fsun").textContent=set?`Sunset ${clock(r.sunset)}`:`Sun is down`;$("#fsuns").textContent=`Sunrise ${clock(r.sunrise)}. ${moon}.`;TON.sun=`Sunset ${clock(r.sunset)}, sunrise ${clock(r.sunrise)}.`;TON.moon=`${moon}.`;tonight()});
const space=()=>safe(async()=>{const S="https://services.swpc.noaa.gov/";
const [k,f]=await Promise.allSettled([get(S+"json/planetary_k_index_1m.json"),get(S+"json/goes/primary/xray-flares-latest.json")]);
if(k.value){const x=k.value.at(-1).kp_index,[a,b]=x>=7?["Northern lights possible!","After dark, look north, away from town lights."]:x>=5?["Small chance of northern lights","Look low in the north from a dark spot."]:["No northern lights","Space weather is quiet right now."];$("#faur").textContent=a;$("#faurs").textContent=b;TON.aur=a+".";tonight()}
if(f.value?.[0]?.max_class){const m=f.value[0].max_class,size={A:"tiny",B:"tiny",C:"small",M:"medium",X:"huge"}[m[0]]||"";
$("#flare").textContent=`Latest burst of energy: ${m}, which is ${size}. Scale runs A, B, C, M, X, each 10 times stronger. Only M and X can disturb radio or GPS.`}});

// News and money come from news.json, rebuilt on GitHub every 30 minutes
function spark(h){if(!h||h.length<2)return"";const lo=Math.min(...h),r=Math.max(...h)-lo||1,pts=h.map((v,i)=>`${(i*200/(h.length-1)).toFixed(1)},${(42-(v-lo)/r*38).toFixed(1)}`).join(" ");
return`<svg class="spark" viewBox="0 0 200 46" preserveAspectRatio="none"><polygon fill="#e9b95a22" points="0,46 ${pts} 200,46"/><polyline fill="none" stroke="#e9b95a" stroke-width="2" vector-effect="non-scaling-stroke" points="${pts}"/></svg>`}
const item=(i,tag)=>`<details class="news"><summary>${tag?`<span><em>${tag}</em>${esc(i.h)}</span>`:esc(i.h)}</summary><div>${i.d?esc(i.d):""}<small>${esc(i.s||"USNI News")}${i.n>1?` · covered by ${i.n} newsrooms`:""} · ${md(i.t*1000)}, ${clock(i.t*1000)}</small>${ext(i.u,"Read the full story →")}</div></details>`;
const OPEN=new Set();
const fresh=(a,hours)=>{const seen=new Set();return(a||[]).filter(i=>{const k=i.h.toLowerCase().replace(/\W/g,"");if(seen.has(k)||Date.now()-i.t*1000>=hours*36e5)return false;seen.add(k);return true})};
function list(el,f,empty,max=4){const all=OPEN.has(el);$(el).innerHTML=(f.slice(0,all?99:max).map(i=>item(i)).join("")+(f.length>max?`<button type="button" class="morebtn" data-more="${el}">${all?"Show less":`${f.length-max} more`}</button>`:""))||`<div class="pad">${empty}</div>`;done(el)}
let DATA;
function drawNews(){const d=DATA;if(!d)return;
const local=fresh(d.local,168),faith=fresh(d.faith,72),top=fresh(d.top,48);
$("#rightnow").innerHTML=top[0]?item(top[0]).replace('<details class="news">','<details class="news" open>'):`<div class="pad">Nothing major right now.</div>`;
list("#faith",faith,"Nothing new today.",2);list("#local",local,"Nothing new from Door County.",3);list("#news",top.slice(1),"No other major stories.",2);list("#navy",fresh(d.navy,120).filter(i=>!/\bPulse\b/.test(i.h)),"No new reports this week.",2);
list("#mnews",fresh(d.market,72),"No market news right now.");list("#biz",fresh(d.biz,168),"Nothing new that affects owners.")}
const news=()=>safe(async()=>{const d=await get("news.json?"+Date.now());DATA=d;drawNews();
$("#updated").textContent=d.built?`News updated ${clock(d.built*1000)}`:"";
STORMS=d.storms||[];HL.sp=d.money?.stocks;drawHL();
const M=d.money||{};
$("#cards").innerHTML=["mortgage","gas","inflation"].filter(k=>M[k]&&Date.now()-new Date(M[k].date)<(k==="inflation"?80:14)*864e5).map(k=>{const m=M[k];return`<div class="card"><span>${esc(m.name)}</span><div class="big">${esc(m.value)}</div>${spark(m.hist)}<span>${esc(m.note)}</span><span>${k==="inflation"?fmt(m.date+"T12:00:00Z",{month:"long"})+" report":"As of "+md(m.date+"T12:00:00Z")}</span></div>`}).join("")},"#rightnow");
document.addEventListener("click",e=>{const m=e.target.closest("[data-more]");if(m){const k=m.dataset.more;OPEN.has(k)?OPEN.delete(k):OPEN.add(k);drawNews()}const j=e.target.closest("[data-jump]");if(j)$("#"+j.dataset.jump).scrollIntoView({behavior:"smooth"})});

// Debt clock: official Treasury totals, ticking at the recent average pace
let DEBT,RATE=0;
const debt=()=>safe(async()=>{const a=(await get("https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page[size]=120")).data;
const v=x=>+x.tot_pub_debt_out_amt,t=x=>Date.parse(x.record_date+"T21:00:00Z"),n=a[0],o=a.at(-1);DEBT={v:v(n),t:t(n)};RATE=Math.max(0,(v(n)-v(o))/(t(n)-t(o)));
drawHL();$("#debtc").innerHTML=`<div class="debt" id="debtn"></div><span class="sub">Estimate, ticking at the average pace of the past six months. Last official total: $${(v(n)/1e12).toFixed(2)} trillion on ${md(n.record_date+"T12:00:00Z")}.</span>${spark(a.map(x=>v(x)/1e12).reverse())}<span class="sub">About $${(RATE*864e5/1e9).toFixed(1)} billion more each day.</span>`;done("#debtc");tickDebt()},"#debtc");
function tickDebt(){const e=$("#debtn");if(e&&DEBT)e.textContent="$"+Math.round(DEBT.v+RATE*Math.max(0,Date.now()-DEBT.t)).toLocaleString("en-US")}
setInterval(()=>{if(location.hash==="#money"&&!document.hidden)tickDebt()},100);

// Live markets (TradingView's free widget)
const MARKET="https://s.tradingview.com/embed-widget/market-overview/?locale=en#"+encodeURIComponent(JSON.stringify({colorTheme:"dark",isTransparent:true,showChart:true,dateRange:"1M",plotLineColorGrowing:"#e9b95a",plotLineColorFalling:"#e9b95a",belowLineFillColorGrowing:"rgba(233,185,90,.14)",belowLineFillColorFalling:"rgba(233,185,90,.14)",belowLineFillColorGrowingBottom:"rgba(233,185,90,0)",belowLineFillColorFallingBottom:"rgba(233,185,90,0)",symbolActiveColor:"rgba(233,185,90,.12)",width:"100%",height:"100%",tabs:[{title:"Markets",symbols:[["FOREXCOM:SPXUSD","S&P 500"],["FOREXCOM:DJI","Dow"],["FOREXCOM:NSXUSD","Nasdaq 100"],["FOREXCOM:US2000","Small companies"],["TVC:USOIL","Oil"],["TVC:GOLD","Gold"]].map(([s,d])=>({s,d}))}]}));

// Big storms, nationwide
let STORMS=[];
const KINDS=[[/Hurricane|Typhoon/,"🌀"],[/Tropical Storm|Storm Surge/,"🌀"],[/Tornado/,"🌪️"],[/Blizzard/,"❄️"],[/Ice Storm/,"🧊"],[/Winter Storm/,"🌨️"],[/Extreme (Cold|Heat)/,"🌡️"],[/Severe Thunderstorm/,"⛈️"],[/Flash Flood/,"🌊"],[/High Wind/,"💨"],[/^Flood Warning/,"🌊"]];
const STATES=new Set("AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC PR".split(" "));
const storms=(el="#storms")=>safe(async()=>{const a=(await get(`${NWS}/alerts/active?status=actual&severity=Extreme,Severe`)).features.map(f=>f.properties);const g={};
a.forEach(p=>{const k=KINDS.findIndex(x=>x[0].test(p.event));if(k<0)return;const o=g[p.event]||(g[p.event]={k,n:0,st:new Set(),p});o.n++;(p.geocode?.UGC||[]).forEach(u=>STATES.has(u.slice(0,2))&&u[2]&&o.st.add(u.slice(0,2)))});
const named=STORMS.map(s=>`<div class="event">${ico("🌀")} <b>${esc(s.name)}</b><span>${esc(s.kind)}, winds ${esc(s.wind)} mph</span></div>`).join("");
const rows=Object.entries(g).filter(x=>x[1].st.size).sort((x,y)=>x[1].k-y[1].k).slice(0,7).map(([e,o])=>`<details class="news"><summary><span>${ico(KINDS[o.k][1])} ${esc(e)}: ${[...o.st].sort().slice(0,8).join(", ")}${o.st.size>8?" +"+(o.st.size-8):""}</span></summary><div>${esc(o.p.headline)}<small>${o.n} alert${o.n>1?"s":""} of this kind. One example shown.</small>${esc((o.p.description||"").slice(0,400))}…</div></details>`).join("");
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
function drawHL(){const r=[],add=(icon,title,sub,to,tr)=>r.push(`<a class="event" href="#${to}"${tr!=null?` data-tr="${tr}"`:""}><i>${ico(icon)}</i><b>${title}</b><span>${sub}</span></a>`);
if(HL.storm)add("🌨️",esc(HL.storm[0]),esc(HL.storm[1]),"weather");
if(HL.quake){const p=HL.quake.properties;add("🌎",`${p.mag.toFixed(1)} earthquake`,`${esc(p.place)} · ${md(p.time)}, ${clock(p.time)}`,"track",0)}
if(HL.fire){const p=HL.fire.properties;add("🔥",`${esc(p.IncidentName)} fire, ${esc((p.POOState||"").slice(3))}`,`${Math.round(p.IncidentSize).toLocaleString()} acres${p.PercentContained!=null?`, ${p.PercentContained}% contained`:""}`,"track",1)}
if(HL.volc?.length)add("🌋",`${HL.volc.length} US volcano${HL.volc.length>1?"es":""} on alert`,esc(HL.volc.map(v=>v.volcano_name_appended.replace(/ Volcano$/,"")).join(", ")),"track",2);
if(NEXT){const [rk,what]=NEXT.name.split("|").map(x=>x.trim());add("🚀",`Launch: ${esc(what||rk)}`,`${md(NEXT.net)} at ${clock(NEXT.net)} · ${esc(rk)}`,"space")}
if(HL.sp&&Date.now()-new Date(HL.sp.date)<2.5*864e5)add("📈",`S&P 500: ${esc(HL.sp.value)}`,`${esc(HL.sp.note.replace(/^.*companies\. /,"").replace(/\.$/,""))} · close of ${md(HL.sp.date+"T12:00:00Z")}`,"money");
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
["💻","Cyber attacks","https://livethreatmap.radware.com/","One security firm's view. Decline the cookie box."],
["☄️","Asteroids","https://eyes.nasa.gov/apps/asteroids/#/watch","NASA: next five close passes."]];
let TR=0,tmap,tdots,trSeq=0;
const row=(t,sub)=>`<div class="event">${t}<span>${sub}</span></div>`;
const dot=(ll,size,color,html)=>L.marker(ll,{icon:L.divIcon({className:"",iconSize:[size,size],html:`<div class="pulse" style="width:${size}px;height:${size}px;--c:${color}"></div>`})}).bindPopup(html).addTo(tdots);
const DRAW={
async quakes(){const f=(await get("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson")).features.filter(x=>x.properties.mag>=4.5);const top=[...f].sort((a,b)=>b.properties.mag-a.properties.mag)[0],big=f.filter(x=>x.properties.mag>=6),us=f.filter(x=>/Alaska|California|Hawaii|Puerto Rico|, (Nevada|Oregon|Washington|Utah|Idaho|Montana|Oklahoma|Texas)$|, CA$/.test(x.properties.place)),ts=f.filter(x=>x.properties.tsunami&&x.properties.mag>=6.5);
const watch=top?[`<b>Biggest</b>: ${top.properties.mag.toFixed(1)}, ${esc(top.properties.place)}, ${md(top.properties.time)}.`,big.length?`<b>${big.length} strong</b> (6.0 or higher) in the past week.`:"Nothing 6.0 or higher in the past week.",us.length?`<b>${us.length} in US states or territories</b> at 4.5 or higher.`:"Nothing 4.5 or higher in the US."]:[];
if(ts.length)watch.push(`USGS flagged ${ts.length} for tsunami review. That flag is not a warning; check tsunami.gov.`);
return{watch,view:[[25,-60],1],
dots:f.map(x=>[[x.geometry.coordinates[1],x.geometry.coordinates[0]],Math.round((x.properties.mag-3)*5),"#ff6b5e",`Strength ${x.properties.mag.toFixed(1)}<br>${esc(x.properties.place)}<br>${md(x.properties.time)}`]),
list:f.sort((a,b)=>b.properties.mag-a.properties.mag).slice(0,5).map(x=>row(`<b>${x.properties.mag.toFixed(1)}</b> · ${esc(x.properties.place)}`,`${md(x.properties.time)} · ${x.properties.mag>=7?"major":x.properties.mag>=6?"strong":"moderate"}`))}},
async fires(){const d=await get("https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations_Current/FeatureServer/0/query?where=IncidentTypeCategory%3D%27WF%27&outFields=IncidentName,IncidentSize,PercentContained,POOState,FireDiscoveryDateTime&orderByFields=FireDiscoveryDateTime%20DESC&resultRecordCount=2000&f=geojson");
const f=d.features.filter(x=>x.geometry&&x.properties.IncidentSize>=10&&Date.now()-x.properties.FireDiscoveryDateTime<21*864e5);const info=p=>`${Math.round(p.IncidentSize).toLocaleString()} acres${p.PercentContained!=null?`, ${p.PercentContained}% contained`:""} · ${esc((p.POOState||"").slice(3))} · started ${md(p.FireDiscoveryDateTime)}`;
const open=f.filter(x=>x.properties.IncidentSize>=1000&&(x.properties.PercentContained??0)<50),wi=f.filter(x=>x.properties.POOState==="US-WI"),lg=[...f].sort((a,b)=>b.properties.IncidentSize-a.properties.IncidentSize)[0];
const watch=f.length?[`<b>Largest</b>: ${esc(lg.properties.IncidentName)}, ${info(lg.properties)}.`,open.length?`<b>${open.length} large fire${open.length>1?"s":""} under half contained</b> (1,000+ acres).`:"No large fires running under half contained.",wi.length?`<b>In Wisconsin</b>: ${esc(wi.map(x=>x.properties.IncidentName).join(", "))}.`:"None in Wisconsin."]:["Quiet. No new US fires over 10 acres in three weeks."];
return{watch,view:[[38,-96],3],dots:f.map(x=>[[x.geometry.coordinates[1],x.geometry.coordinates[0]],Math.min(30,10+Math.sqrt(x.properties.IncidentSize)/4),"#ff9f43",`<b>${esc(x.properties.IncidentName)} fire</b><br>${info(x.properties)}`]),
list:f.sort((a,b)=>b.properties.IncidentSize-a.properties.IncidentSize).slice(0,5).map(x=>row(`<b>${esc(x.properties.IncidentName)}</b>`,info(x.properties))),empty:"No US fires over 10 acres started in the past three weeks."}},
async volcanoes(){const [u,e]=await Promise.allSettled([get("https://volcanoes.usgs.gov/hans-public/api/volcano/getCapElevated"),get("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes&days=30")]);if(!u.value&&!e.value)throw Error("none");
const dots=[],list=[];(u.value||[]).forEach(v=>{const c=v.color_code==="RED"?"#ff6b5e":v.color_code==="ORANGE"?"#ff9f43":"#e9e95a",lv={WARNING:"Warning: eruption under way or coming",WATCH:"Watch: elevated unrest or a small eruption",ADVISORY:"Advisory: restless"}[v.alert_level]||v.alert_level;
dots.push([[v.latitude,v.longitude],14,c,`<b>${esc(v.volcano_name_appended)}</b><br>${esc(lv)}`]);list.push(row(`<b>${esc(v.volcano_name_appended)}</b>`,esc(lv)))});
(e.value?.events||[]).forEach(v=>{const g=v.geometry.at(-1);if(!g||Date.now()-new Date(g.date)>21*864e5)return;dots.push([[g.coordinates[1],g.coordinates[0]],12,"#c792ea",`${esc(v.title)}<br>${md(g.date)}`]);list.push(row(`<b>${esc(v.title)}</b>`,"Activity reported "+md(g.date)))});
const lvl=(u.value||[]),hot=lvl.filter(v=>["WARNING","WATCH"].includes(v.alert_level));
const watch=u.value?[hot.length?`<b>Most active US volcanoes</b>: ${esc(hot.map(v=>v.volcano_name_appended.replace(/ Volcano$/,"")+" ("+v.alert_level.toLowerCase()+")").join(", "))}.`:"No US volcano at watch or warning.",lvl.length-hot.length?`${lvl.length-hot.length} more restless but not erupting (advisory).`:""].filter(Boolean):[];
return{watch,view:[[30,-120],1],dots,list:list.slice(0,6),empty:"No volcano alerts right now."}}};
async function tracker(i){TR=i;const seq=++trSeq,[,name,kind,note]=TRACKERS[i],web=kind.startsWith("http"),radar=kind==="storms",f=$("#tframe"),m=$("#tmap"),list=$("#tlist");
$$("#tbtns button").forEach((b,j)=>b.classList.toggle("on",i===j));$("#tnote").textContent=note;$("#tview").dataset.title=name;
f.hidden=!(web||radar);m.hidden=web||radar;list.innerHTML="";delete list.dataset.ok;watchBox("#twatch",[]);
if(web||radar){const src=radar?USMAP:kind;if(f.getAttribute("src")!==src)f.src=src;if(radar)storms("#tlist");return}
if(!window.L)return;if(!tmap){tmap=dark("tmap",[25,-60],1);tdots=L.layerGroup().addTo(tmap)}tmap.invalidateSize();tdots.clearLayers();list.innerHTML=row("Loading…","");
try{const r=await DRAW[kind]();if(seq!==trSeq)return;tmap.setView(...r.view);tdots.clearLayers();watchBox("#twatch",r.watch||[]);r.dots.forEach(d=>dot(...d));list.innerHTML=r.list.join("")||row(r.empty||"Nothing to report.","")}
catch(e){console.warn(e);if(seq===trSeq)list.innerHTML=row("Not available right now.","Tap the button to try again.")}}
$("#tbtns").innerHTML=TRACKERS.map((t,i)=>`<button type="button" data-i="${i}"><i>${ico(t[0])}</i>${t[1]}</button>`).join("");
$("#tbtns").onclick=e=>{const b=e.target.closest("button");if(b)tracker(+b.dataset.i)};

let NEXT;
function tickLaunch(){const e=$("#cd");if(!NEXT||!e)return;const t=Math.max(0,Math.floor((new Date(NEXT.net)-Date.now())/1000));
e.textContent=t?`${Math.floor(t/86400)}d ${Math.floor(t/3600)%24}h ${Math.floor(t/60)%60}m ${t%60}s`:"Liftoff time"}
const WHY={"Communications":"More internet and phone coverage from space, including rural areas.","Earth Science":"Better data on weather, land and water.","Government/Top Secret":"A government mission. Details are not public.","Navigation":"Keeps GPS-style maps and timing accurate.","Resupply":"Carries food and gear to people living in space.","Human Exploration":"People are on board.","Planetary Science":"A trip to study another world.","Astrophysics":"A telescope or probe to study deep space.","Lunar Exploration":"Part of the race back to the Moon.","Test Flight":"A test of a new rocket or system. Failure is possible."};
const launch=()=>safe(async()=>{const d=await get("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
const up=d.results.filter(x=>new Date(x.net)>new Date()).slice(0,3);if(!up.length)throw Error("none");NEXT=up[0];drawHL();
$("#launch").innerHTML=up.map((x,i)=>{const [rocket,what]=x.name.split("|").map(s=>s.trim()),m=x.mission||{},about=(m.description||"").match(/^.{30,}?\.(?=\s+[A-Z]|$)/s)?.[0]||m.description||"";
return`<div class="launch">${i?"":'<div class="big" id="cd"></div>'}<b>${esc(what||rocket)}</b><div class="sub" style="margin:0">${esc(rocket)} · ${md(x.net)} at ${clock(x.net)} · ${esc(x.pad?.location?.name)}</div>${about?`<p>${esc(about)}</p>`:""}${WHY[m.type]?`<p class="why">Why it matters: ${WHY[m.type]}</p>`:""}</div>`}).join("");done("#launch");tickLaunch()},"#launch");
const otd=()=>safe(async()=>{const n=fmt(Date.now(),{month:"2-digit",day:"2-digit"}).split("/");const d=await get(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${n[0]}/${n[1]}`);
$("#otd").innerHTML=(d.selected.filter(x=>!/assassin|kill|massacre|bomb|execut|opened fire|dead|died|death|murder|war\b/i.test(x.text))).slice(0,1).map(x=>`<div class="event"><b style="color:var(--gold)">${esc(x.year)}</b> ${esc(x.text)}</div>`).join("")+`<div class="stamp pad">Wikipedia</div>`;done("#otd")},null).then(()=>{const e=$("#otd");e.hidden=e.previousElementSibling.hidden=!e.dataset.ok});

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
const camcard=c=>`<div class="card">${cam(c)}<div class="cap"><b>${esc(c[1])}</b></div></div>`;
$("#herocam").innerHTML=cam(CAMS[0])+`<div class="cap"><b>${esc(CAMS[0][1])}</b></div>`;$("#camlist").innerHTML=CAMS.map(camcard).join("");for(const[k,v]of Object.entries(GROUPS))$("#"+k).innerHTML=v.map(camcard).join("");$("#nasa").innerHTML=camcard(NASA);
$$(".cam").forEach(c=>eye.observe(c));

// Military aircraft, drawn here. The free feed allows 100 looks a day, so refresh gently.
let milmap,mildots,milAt=0;
let milData,milGot=0;
async function milFetch(){if(!milData||Date.now()-milGot>6e5){const d=await get("https://avioadsb.org/v1/mil");milData=(d.ac||[]).filter(x=>x.lat!=null);milGot=Date.now()}return milData}
const watchBox=(el,lines,foot)=>{const e=$(el);e.hidden=!lines.length;e.innerHTML=lines.length?`<div class="pad watch"><h3>Worth watching</h3><ul>${lines.map(l=>`<li>${l}</li>`).join("")}</ul>${foot?`<span class="sub">${foot}</span>`:""}</div>`:""};
// Plain rules over the live feed: rare aircraft, emergency codes, where activity is, what is close to home
const RARE=[[/\bE-?4B\b|^E4 /,"E-4B flying command post","airborne command center for top leaders"],[/VC-25/,"VC-25, the Air Force One aircraft","carries the President when he is aboard"],[/\bE-?6B?\b|^E6 /,"E-6B Mercury","relays orders to nuclear forces"],[/RC-?135|^R135/,"RC-135","listens to enemy signals"],[/WC-?135/,"WC-135","sniffs the air for nuclear fallout"],[/\bU-?2S?\b|^U2 /,"U-2","high-altitude spy plane"],[/RQ-?4|MQ-?4|Global Hawk|Triton/i,"Global Hawk or Triton drone","long-range surveillance"],[/\bE-?3\b|^E3(CF|TF) |Sentry/i,"E-3 Sentry","radar command plane"],[/\bB-?52|^B52/,"B-52","heavy bomber"],[/\bB-?2A?\b|^B2 /,"B-2","stealth bomber"],[/\bB-?1B?\b|^B1 /,"B-1","bomber"]];
const TANKER=/^(K35R|K35E|KC35) |KC-?135|KC-?46|Pegasus|Stratotanker|MRTT|Voyager/i;
const region=x=>{const a=x.lat,o=x.lon;return a>24&&a<50&&o>-126&&o<-66?"the lower 48":a>12&&a<42&&o>32&&o<63?"the Middle East":a>35&&a<72&&o>-11&&o<45?"Europe":o>95||o<-150?"the Pacific and Asia":"elsewhere"};
const miles=(a,b,c,d)=>{const r=Math.PI/180;return 3959*Math.acos(Math.min(1,Math.sin(a*r)*Math.sin(c*r)+Math.cos(a*r)*Math.cos(c*r)*Math.cos((d-b)*r)))};
function airRead(a){const up=a.filter(x=>x.alt_baro!=="ground"),kind=x=>`${x.t||""} ${x.desc||""}`,L2=[],name=x=>esc(x.flight?.trim()||x.r||x.hex);
up.filter(x=>x.squawk==="7700").forEach(x=>L2.push(`<b>Emergency code</b>: ${name(x)}, ${esc(x.desc||x.t||"military aircraft")}, over ${region(x)}.`));
for(const[re,label,why]of RARE){const m=up.filter(x=>re.test(kind(x)));if(m.length)L2.push(`<b>${m.length>1?m.length+" × ":""}${label}</b> over ${[...new Set(m.map(region))].join(" and ")}: ${why}.`)}
if(!L2.length)L2.push("No command, spy or bomber aircraft broadcasting right now.");
const by=list=>Object.entries(list.reduce((o,x)=>(o[region(x)]=(o[region(x)]||0)+1,o),{})).sort((p,q)=>q[1]-p[1]).map(([k,n])=>`${n} ${k==="elsewhere"?"elsewhere":"over "+k}`).join(", ");
const t=up.filter(x=>TANKER.test(kind(x)));L2.push(t.length?`<b>${t.length} refueling tankers</b> up: ${by(t)}.`:"No refueling tankers broadcasting.");
const near=up.filter(x=>miles(44.83,-87.38,x.lat,x.lon)<200);L2.push(near.length?`<b>${near.length} within 200 miles of Door County</b>: ${esc([...new Set(near.map(x=>x.desc||x.t||"military aircraft"))].slice(0,3).join(", "))}.`:"Nothing military within 200 miles of Door County.");
L2.push(`${up.length} military aircraft airborne and visible: ${by(up)}.`);return L2}
async function airWatch(){try{watchBox("#airwatch",airRead(await milFetch()),`Read at ${clock(milGot)}. Most flights are routine. This free feed sees only some military aircraft, so a quiet list does not mean a quiet sky.`)}catch{watchBox("#airwatch",[])}}
async function military(){if(!milmap){milmap=dark("milmap",[39,-95],3);mildots=L.layerGroup().addTo(milmap)}milmap.invalidateSize();
try{const a=await milFetch();mildots.clearLayers();
a.forEach(x=>L.marker([x.lat,x.lon],{icon:L.divIcon({className:"plane",iconSize:[20,20],html:`<div style="transform:rotate(${+x.track||0}deg)">▲</div>`})}).bindPopup(`<b>${esc(x.flight||x.r||x.hex)}</b><br>${esc(x.desc||x.t||"Military aircraft")}<br>${x.alt_baro==="ground"?"On the ground":x.alt_baro!=null?(+x.alt_baro).toLocaleString()+" feet up":""}`).addTo(mildots));
$("#planesnote").textContent=`${a.length} military aircraft broadcasting worldwide at ${clock(milGot)}. Data: AvioADSB.`;airWatch()}
catch{$("#planesnote").textContent="The free military feed is at its daily limit for your network, or is down. Try again later."}}
setInterval(()=>{if(!document.hidden&&location.hash==="#track"){airWatch();if(PICK.planes===3)military()}},6e5);

// Buttons
$$(".chips[data-for]").forEach(c=>{const id=c.dataset.for;c.innerHTML=MAPS[id].map((m,i)=>`<button type="button" data-i="${i}">${m[0]}</button>`).join("");
c.onclick=e=>{const b=e.target.closest("button");if(b)pick(id,+b.dataset.i)}});
const PICK={wx:0,ships:0,planes:0};
function pick(id,i){PICK[id]=i;const m=MAPS[id][i],f=$("#"+id),mil=m[1]==="mil";if(id==="planes"){f.hidden=mil;$("#milmap").hidden=!mil}if(!mil&&f.getAttribute("src")!==m[1])f.src=m[1];$("#"+id+"note").textContent=m[2];if(mil)military();$$(`[data-for="${id}"] button`).forEach((b,j)=>b.classList.toggle("on",i===j))}
$("#share").onclick=async()=>{const d={title:"The Watchtower",text:"Door County and the world, at a glance.",url:"https://mattfoxdc.github.io/watchtower/"};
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
if(id==="track"){pick("ships",PICK.ships);pick("planes",PICK.planes);airWatch();tracker(TR)}
if(id==="weather"){pick("wx",PICK.wx);storms();pictures();aurora()}
if(id==="money"){load("#market",MARKET);tickDebt()}
if(id==="space"){load("#stars",$("#stars").dataset.src);load("#solar",$("#solar").dataset.src);pictures();iss().then(()=>issMap?.invalidateSize());issTimer=setInterval(()=>document.hidden||iss(),5000);starlink();slT=setInterval(()=>document.hidden||drawSats(),3000)}}
addEventListener("hashchange",show);show();
const tick=()=>$("#clock").textContent=fmt(Date.now(),{weekday:"long",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})+" Door County time";
const every=(min,...f)=>{f.forEach(x=>x());setInterval(()=>document.hidden||f.forEach(x=>x()),min*6e4)};
$$("[data-ic]").forEach(e=>e.innerHTML=ico(e.dataset.ic));
if(/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone){let off;try{off=localStorage.getItem("a2hs")}catch{}if(!off)$("#a2hs").hidden=false}
$("#a2hsx").onclick=()=>{$("#a2hs").hidden=true;try{localStorage.setItem("a2hs",1)}catch{}};
tick();setInterval(tick,15000);setInterval(tickLaunch,1000);
setInterval(pictures,3e5);
every(5,alerts,obs,water,space,radar);every(15,news,highlights,forecast);every(30,sun,debt);every(360,launch,otd);
setInterval(()=>{if(!document.hidden&&location.hash==="#weather")storms()},6e5);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){alerts();obs();news()}});
