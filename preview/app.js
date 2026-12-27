const HOME=[44.834,-87.377],TZ="America/Chicago",NWS="https://api.weather.gov";
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const fmt=(t,o)=>new Date(t).toLocaleString("en-US",{timeZone:TZ,...o}),clock=t=>fmt(t,{hour:"numeric",minute:"2-digit"}),md=t=>fmt(t,{month:"short",day:"numeric"});
const get=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error(r.status);return r.json()};

// ── Channels. Add a line to add a view. ──
const yt=(name,id,note="Sound is off. Tap the video for sound.")=>({name,type:"frame",src:`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&rel=0`,note});
const map=(name,src,note,cls="")=>({name,type:"frame",src,note,cls,tall:true});
const WINDY=(o,z=7)=>`https://embed.windy.com/embed2.html?lat=44.8&lon=-87.4&zoom=${z}&level=surface&overlay=${o}&menu=&message=true&calendar=now&type=map&location=coordinates&metricWind=mph&metricTemp=%C2%B0F`;
const SHIP=(a,o,z)=>`https://embed.myshiptracking.com/embed?myst_width=100%25&myst_height=600&zoom=${z}&lat=${a}&lng=${o}`;
const AIR=(a,o,z)=>`https://avioadsb.org/embed/map?lat=${a}&lon=${o}&zoom=${z}&style=dark&theme=dark&accent=e9b95a`;
const img=(name,src,note)=>({name,type:"img",src,note});
const CHANNELS={
Cameras:[yt("Sturgeon Bay canal, north","ZYKB7IqxMZ4"),yt("Sturgeon Bay canal, south","bUomNllBJRU"),yt("Washington Island ferry","UmiLYeh8-r8"),yt("Northport Pier 1","Zot8ShPuuKg"),yt("Northport Pier 2","TXQcLxneF5A"),yt("Gills Rock dock","aznpm4poXp4"),yt("Ephraim harbor","iKZtz27o6ns"),yt("Ephraim, Edgewater view","yUZ01qLCNfo"),yt("Goats on the roof","HaxnYyI7YvI"),yt("St. Peter's Square","K-zknhNgt7Y")],
Weather:[map("Radar",WINDY("radar"),"Press ▶ to run it forward. Yellow and red are heavy."),map("Clouds",WINDY("satellite",6),"Satellite view of clouds."),map("Wind",WINDY("wind",6),"Moving lines show wind direction."),map("Waves",WINDY("waves"),"Wave height on the lake and bay."),map("Lightning","https://map.blitzortung.org/index.php?interactive=1&NavigationControl=0&FullScreenControl=0&Cookies=0&InfoDiv=0&MenuButtonDiv=1&ScaleControl=0&LightningRangeValue=6&LightningStriking=1&MapStyle=3&MapStyleRangeValue=0&Advertisment=0#5/44.8/-87.4","Strikes as they happen. Quiet in winter.")],
Ships:[map("Great Lakes",SHIP(44.83,-87.35,7),"Tap a ship for its name and where it is headed.","night"),map("Cruise ports",SHIP(24.5,-79,6),"Florida and the Bahamas. The layers button shows ship types.","night"),map("World",SHIP(30,-30,3),"Zoom in anywhere.","night")],
Planes:[map("Near Door County",AIR(44.83,-87.38,7),"Tap a plane for details."),map("All US",AIR(39,-95,4),"Tap a plane for details."),map("Europe",AIR(48,10,4),"Tap a plane for details."),{name:"Military",type:"mil",tall:true,note:"Military aircraft that are broadcasting."}],
Space:[map("Night sky","https://stellarium-web.org/","The sky over you. Drag to look around."),{name:"Space station",type:"iss",tall:true,note:"Where the station is right now."},yt("Earth from the station","tj4knR4r1UU"),{name:"Next launch",type:"launch",note:"Times often slip."},img("The sun","https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_0193.jpg","Latest NASA picture."),img("Earth","https://cdn.star.nesdis.noaa.gov/GOES19/ABI/FD/GEOCOLOR/678x678.jpg","Latest weather satellite picture. Dark side is night."),img("Northern lights","https://services.swpc.noaa.gov/images/aurora-forecast-northern-hemisphere.jpg","Green shows where they can be seen."),{name:"Big events",type:"events",tall:true,note:"Red: earthquake. Orange: wildfire. Purple: volcano. Tap a dot."}]};

let cur={g:"Cameras",i:0},auto=true,leaf,timer,key="";
const W={pop:null,alerts:0,sun:null,launch:null};

const dark=(el,c,z)=>{const m=L.map(el,{scrollWheelZoom:false}).setView(c,z);m.attributionControl.setPrefix(false);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{className:"base",attribution:"© OpenStreetMap"}).addTo(m);return m};
const dot=(ll,s,c,h)=>L.marker(ll,{icon:L.divIcon({className:"",iconSize:[s,s],html:`<div class="pulse" style="width:${s}px;height:${s}px;--c:${c}"></div>`})}).bindPopup(h);
const draw={
async mil(el,say){const m=dark(el,[39,-95],3);leaf=m;try{const d=await get("https://avioadsb.org/v1/mil");if(leaf!==m)return;const a=(d.ac||[]).filter(x=>x.lat!=null);a.forEach(x=>L.marker([x.lat,x.lon],{icon:L.divIcon({className:"plane",iconSize:[20,20],html:`<div style="transform:rotate(${+x.track||0}deg)">▲</div>`})}).bindPopup(`<b>${esc(x.flight||x.r||x.hex)}</b><br>${esc(x.desc||x.t||"Military aircraft")}`).addTo(m));say(`${a.length} military aircraft broadcasting. Data: AvioADSB.`)}catch{if(leaf===m)say("The free military feed is at its limit or down. Try later.")}},
async iss(el,say){const m=dark(el,HOME,2);leaf=m;const mark=L.circleMarker(HOME,{radius:9,color:"#e9b95a",fillOpacity:.9}).addTo(m);const go=async()=>{try{const p=await get("https://api.wheretheiss.at/v1/satellites/25544");if(leaf!==m)return;mark.setLatLng([p.latitude,p.longitude]);m.setView([p.latitude,p.longitude],2,{animate:false});say(`${Math.round(p.altitude*.621371)} miles up, moving ${Math.round(p.velocity*.621371).toLocaleString()} mph.`)}catch{}};go();timer=setInterval(go,5000)},
async events(el,say){const m=dark(el,[25,-40],1);leaf=m;const U="https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=";
const [q,f,v]=await Promise.allSettled([get("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson"),get(U+"wildfires&days=7"),get(U+"volcanoes&days=14")]);if(leaf!==m)return;
q.value?.features.forEach(x=>dot([x.geometry.coordinates[1],x.geometry.coordinates[0]],Math.round(x.properties.mag*2.4),"#ff6b5e",`Earthquake ${x.properties.mag.toFixed(1)}<br>${esc(x.properties.place)}`).addTo(m));
[[f,"#ff9f43"],[v,"#c792ea"]].forEach(([r,c])=>r.value?.events.filter(e=>!/prescribed/i.test(e.title)).forEach(e=>{const p=e.geometry.at(-1)?.coordinates;if(p&&typeof p[0]==="number")dot([p[1],p[0]],12,c,esc(e.title)).addTo(m)}))},
launch(el,say){el.className="big";const n=W.launch;if(!n){el.textContent="Launch schedule not available right now.";return}const [r,what]=n.name.split("|").map(s=>s.trim());el.innerHTML=`<b id="cd"></b><div>${esc(r)}</div><div style="color:var(--dim)">${esc(what||"")}<br>${esc(n.pad?.location?.name)}<br>${md(n.net)} at ${clock(n.net)}</div>`;
const go=()=>{const t=Math.max(0,Math.floor((new Date(n.net)-Date.now())/1000));$("#cd").textContent=t?`${Math.floor(t/86400)}d ${Math.floor(t/3600)%24}h ${Math.floor(t/60)%60}m ${t%60}s`:"Liftoff time"};go();timer=setInterval(go,1000)}};

function show(g,i,why){const c=CHANNELS[g][i];cur={g,i};
if(why)$("#note").textContent=why;else $("#note").textContent=c.note;
const k=g+i;if(k!==key){key=k;clearInterval(timer);leaf?.remove();leaf=null;const s=$("#screen");s.innerHTML="";s.classList.toggle("tall",!!c.tall);
const el=document.createElement(c.type==="frame"?"iframe":c.type==="img"?"img":"div");s.appendChild(el);
if(c.type==="frame"){el.allow="autoplay; fullscreen; picture-in-picture";el.allowFullscreen=true;el.title=c.name;el.className=c.cls||"";el.src=c.src}
else if(c.type==="img"){el.alt=c.name;el.src=c.src+"?"+Math.floor(Date.now()/3e5)}
else draw[c.type](el,t=>$("#note").textContent=t)}
$("#title").textContent=c.name;
$("#dial").innerHTML=Object.keys(CHANNELS).map(n=>`<button class="${n===g?"on":""}" data-g="${n}">${n}</button>`).join("");
$("#subs").innerHTML=CHANNELS[g].map((x,j)=>`<button class="${j===i?"on":""}" data-i="${j}">${x.name}</button>`).join("");
const on=$("#subs .on");if(on)$("#subs").scrollLeft=on.offsetLeft-60}

// ── Auto mode: pick what is worth watching right now ──
let turn=0;const find=(g,n)=>CHANNELS[g].findIndex(x=>x.name===n);
function pickAuto(){if(!auto)return;const now=Date.now(),go=(g,n,why)=>show(g,find(g,n),why);
if(W.launch){const m=(new Date(W.launch.net)-now)/6e4;if(m>0&&m<30)return go("Space","Next launch","A rocket is about to launch.")}
if(W.alerts)return go("Weather","Radar","There is a weather warning, so here is the radar.");
if(W.pop>=60)return go("Weather","Radar","Rain or snow is coming, so here is the radar.");
if(W.sun){const rise=new Date(W.sun.sunrise),set=new Date(W.sun.sunset),m=(set-now)/6e4;
if(m<=45&&m>-20)return go("Cameras","Ephraim harbor","Sunset time. Watching the water from Ephraim.");
if(now<rise-18e5||now>+set+12e5){const rome=+new Date().toLocaleString("en-US",{timeZone:"Europe/Rome",hour:"numeric",hourCycle:"h23"});
return rome>=7&&rome<17?go("Cameras","St. Peter's Square","It's dark here, so here is daytime in Rome."):go("Space","Night sky","It's dark here. This is the sky overhead.")}}
const day=["Sturgeon Bay canal, north","Washington Island ferry","Sturgeon Bay canal, south","Ephraim harbor","Gills Rock dock"];go("Cameras",day[turn%day.length],"Touring Door County harbors. Tap any channel to stay put.")}
function setAuto(v){auto=v;$("#auto").classList.toggle("on",v);$("#auto").textContent=v?"Auto":"Auto off"}
$("#auto").onclick=()=>{setAuto(!auto);if(auto)pickAuto();else show(cur.g,cur.i)};
$("#dial").onclick=e=>{const b=e.target.closest("button");if(b){setAuto(false);show(b.dataset.g,0)}};
$("#subs").onclick=e=>{const b=e.target.closest("button");if(b){setAuto(false);show(cur.g,+b.dataset.i)}};

// ── The plain line and what is next ──
const N={};
function words(){const p=[];if(N.sky)p.push(N.sky+".");if(N.wind!=null)p.push(N.wind<4?"Calm.":`${N.wind} mph wind.`);if(W.pop!=null)p.push(W.pop<30?"Staying dry for 3 hours.":`${W.pop}% chance of rain or snow.`);if(p.length)$("#say").textContent=p.join(" ");
const now=Date.now(),up=[];if(W.sun){up.push(["Sunrise",+new Date(W.sun.sunrise)],["Sunset",+new Date(W.sun.sunset)],["Sunrise",+new Date(W.sun.sunrise)+864e5])}if(W.launch)up.push(["Rocket launch",+new Date(W.launch.net)]);
const n=up.filter(x=>x[1]>now).sort((a,b)=>a[1]-b[1])[0];if(n)$("#next").textContent=`Next: ${n[0].toLowerCase()} at ${clock(n[1])}`}
let PT;
async function weather(){try{PT=PT||(await get(`${NWS}/points/${HOME}`)).properties;
const [h,d,a]=await Promise.all([get(PT.forecastHourly),get(PT.forecast),get(`${NWS}/alerts/active?point=${HOME}`)]);
const hs=h.properties.periods.filter(x=>new Date(x.endTime)>new Date());W.pop=Math.max(0,...hs.slice(0,3).map(x=>x.probabilityOfPrecipitation?.value||0));
if($("#temp").textContent==="–"){$("#temp").textContent=hs[0].temperature+"°";N.sky=hs[0].shortForecast}
W.alerts=a.features.length;$("#alerts").innerHTML=a.features.map(f=>`<details class="alert"><summary>⚠️ ${esc(f.properties.event)}</summary><div>${esc(f.properties.headline)}<br><br>${esc(f.properties.instruction||f.properties.description)}</div></details>`).join("");
const days={};d.properties.periods.forEach(x=>{const k=x.startTime.slice(0,10),o=days[k]||(days[k]={});o[x.isDaytime?"hi":"lo"]=x});
$("#days").innerHTML=Object.entries(days).slice(0,7).map(([k,o],i)=>`<div class="row"><b>${i?fmt(k+"T18:00:00Z",{weekday:"short"}):"Today"}</b><span style="flex:1">${esc((o.hi||o.lo).shortForecast)}</span><b>${o.hi?o.hi.temperature+"°":""} <span>${o.lo?o.lo.temperature+"°":""}</span></b></div>`).join("")}catch(e){console.warn(e)}
try{const st=(await get(PT.observationStations)).features[0].properties.stationIdentifier,o=(await get(`${NWS}/stations/${st}/observations/latest`)).properties;
if(Date.now()-new Date(o.timestamp)<3*36e5){if(o.temperature.value!=null)$("#temp").textContent=Math.round(o.temperature.value*9/5+32)+"°";N.sky=o.textDescription||N.sky;if(o.windSpeed.value!=null)N.wind=Math.round(o.windSpeed.value*.621371)}}catch(e){console.warn(e)}words()}
async function sun(){try{const d=fmt(Date.now(),{year:"numeric",month:"2-digit",day:"2-digit"}).replace(/(\d+)\/(\d+)\/(\d+)/,"$3-$1-$2");W.sun=(await get(`https://api.sunrise-sunset.org/json?lat=${HOME[0]}&lng=${HOME[1]}&date=${d}&formatted=0`)).results;words()}catch{}}
async function launch(){try{W.launch=(await get("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=8")).results.find(x=>new Date(x.net)>new Date());words()}catch{}}

const spark=h=>{if(!h||h.length<2)return"";const lo=Math.min(...h),r=Math.max(...h)-lo||1;return`<svg viewBox="0 0 200 36" preserveAspectRatio="none"><polyline fill="none" stroke="#e9b95a" stroke-width="2" vector-effect="non-scaling-stroke" points="${h.map((v,i)=>`${(i*200/(h.length-1)).toFixed(1)},${(33-(v-lo)/r*30).toFixed(1)}`).join(" ")}"/></svg>`};
async function news(){try{const d=await get("../news.json?"+Date.now());
const item=i=>`<details><summary>${esc(i.h)}</summary><div>${esc(i.d||"")}<small>${esc(i.s||"USNI News")} · ${md(i.t*1000)}</small><a href="${esc(i.u)}" target="_blank" rel="noopener">Read the full story →</a></div></details>`;
const fresh=(a,h)=>(a||[]).filter(i=>Date.now()-i.t*1000<h*36e5),none='<div class="row">Nothing new to report.</div>';
$("#news").innerHTML=fresh(d.items,48).map(item).join("")||none;$("#navy").innerHTML=fresh(d.navy,120).slice(0,3).map(item).join("")||none;
const M=d.money||{};$("#money").innerHTML=["stocks","mortgage","gas","inflation"].filter(k=>M[k]&&Date.now()-new Date(M[k].date)<(k==="inflation"?80:14)*864e5).map(k=>`<div><span>${esc(M[k].name)}</span><b>${esc(M[k].value)}</b>${spark(M[k].hist)}<span>${k==="inflation"?fmt(M[k].date+"T12:00:00Z",{month:"long"})+" report":"As of "+md(M[k].date+"T12:00:00Z")}</span></div>`).join("");
const x=(await get("https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page[size]=1")).data[0];
$("#money").insertAdjacentHTML("beforeend",`<div style="grid-column:1/-1"><span>US national debt</span><b>$${(x.tot_pub_debt_out_amt/1e12).toFixed(2)} trillion</b><span>As of ${md(x.record_date+"T12:00:00Z")}</span></div>`)}catch(e){console.warn(e)}}
async function otd(){try{const [m,d]=fmt(Date.now(),{month:"2-digit",day:"2-digit"}).split("/");const r=await get(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${m}/${d}`);
$("#otd").innerHTML=r.selected.filter(x=>!/assassin|kill|massacre|bomb|execut|dead|died|war\b/i.test(x.text)).slice(0,3).map(x=>`<div class="row"><b style="color:var(--gold)">${esc(x.year)}</b><span style="flex:1">${esc(x.text)}</span></div>`).join("")}catch{}}

const tick=()=>$("#clock").textContent=fmt(Date.now(),{weekday:"short",hour:"numeric",minute:"2-digit"});tick();setInterval(tick,15000);
show("Cameras",0,"Tuning in…");
Promise.allSettled([weather(),sun(),launch()]).then(pickAuto);news();otd();
setInterval(()=>{if(!document.hidden){turn++;pickAuto()}},60000);
setInterval(()=>{if(!document.hidden){weather();news()}},3e5);setInterval(()=>{sun();launch()},36e5);
