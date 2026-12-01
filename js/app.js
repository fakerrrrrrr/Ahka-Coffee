/* =========================================================================
   AKHA COFFEE — website code (menus, pages, cart, checkout, PromptPay QR,
   Akha Camp booking, wholesale enquiries). No need to edit.
   ========================================================================= */

/* ---------- helpers & state ---------- */
const $=s=>document.querySelector(s);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function firstLang(){
  const saved=store.get("akha_lang",null); if(LANGS.includes(saved)) return saved;
  if(/\.th$/i.test(location.hostname)) return "th";              // Thai domain opens in Thai
  for(const l of (navigator.languages||[navigator.language||""])){const c=String(l).slice(0,2).toLowerCase();if(LANGS.includes(c))return c}
  return "en";
}
let lang=firstLang();
let big=store.get("akha_big",false);
const LI=()=>LANGS.indexOf(lang);
function t(k,...a){const e=S[k];if(!e)return k;const v=e[LI()]??e[0];return typeof v==="function"?v(...a):v}
const tr=o=>(o&&(o[lang]||o.en))||"";
const baht=n=>"฿"+Number(n).toLocaleString("en-US");
const esc=v=>String(v??"").replace(/[&"<>]/g,c=>({"&":"&amp;",'"':"&quot;","<":"&lt;",">":"&gt;"}[c]));
const prod=id=>PRODUCTS.find(p=>p.id===id);
const priceOf=(id,size)=>{const p=prod(id);return p&&p.sizes?p.sizes[size]??null:null};
const sizesOf=p=>Object.keys(p.sizes||{});
const SIZE_T={"1 box":"box1","12 × 10 g":"box12"};
const gramsOf=(p,z)=>{if(p.grams&&p.grams[z]!=null)return p.grams[z];const m=String(z).match(/([\d.]+)\s*(kg|g)\b/i);return m?(+m[1])*(m[2].toLowerCase()==="kg"?1000:1):0};
const cartKg=()=>cart.reduce((a,l)=>a+gramsOf(prod(l.id),l.size)*l.qty,0)/1000;
const kgTxt=n=>(Math.round(n*100)/100).toString();
const sizeLabel=z=>SIZE_T[z]?t(SIZE_T[z]):z;
const tagOf=p=>p.tag?tr(p.tag):p.roast?roastName(p.roast):"";
const pricedSizes=p=>sizesOf(p).filter(s=>p.sizes[s]!=null);
const minPrice=p=>{const v=pricedSizes(p).map(s=>p.sizes[s]);return v.length?Math.min(...v):null};
const roastName=n=>n==null?"":n<=2?t("rLight"):n===3?t("rMed"):t("rDark");
const typeName=x=>({coffee:t("typeCoffee"),drip:t("typeDrip"),cocoa:t("typeCocoa")})[x]||"";
const grindName=g=>g?t(g):"";
const blendName=b=>b==="gold"?t("bGold"):b==="lm"?t("bLm"):"";
const defRoast=p=>p.roasts?(p.roasts.includes(p.roast)?p.roast:p.roasts[0]):(p.type==="coffee"?p.roast:null);
const mapUrl=a=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(a);
const telHref=p=>"tel:"+String(p).replace(/[^\d+]/g,"");
const lineUrl=txt=>CONFIG.LINE_OA?`https://line.me/R/oaMessage/${encodeURIComponent(CONFIG.LINE_OA)}/?${encodeURIComponent(txt)}`:null;
let cart=store.get("akha_cart",[]).filter(l=>priceOf(l.id,l.size)!=null);
let lastOrder=store.get("akha_last_order",null);
const pick={}; let filter="all", sortBy="feat";

/* ---------- icons & image slots ---------- */
const CAM='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const PIN='<svg class="pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>';
const CARET='<svg class="car" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
const IC={
  market:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9h18l-2 11H5z"/><path d="M8 9l2-5M16 9l-2-5"/></svg>',
  mall:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 21h18M5 21V8l7-4 7 4v13"/><path d="M9 21v-6h6v6"/></svg>',
  hotel:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 20V8M21 20v-6a3 3 0 0 0-3-3H3"/><path d="M3 16h18"/><circle cx="7.5" cy="10.5" r="1.5"/></svg>',
  abroad:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  online:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'
};
function slotHTML(src,label,hint){
  return src?`<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">`
            :`<div class="ph"><span>${CAM}<b>${esc(label)}</b>${hint?`<small>${esc(hint)}</small>`:""}</span></div>`;
}
/* product without a photo yet: a designed label in the brand colours instead of an empty box */
/* the red "Premium Extra" label on every bag: we tick roast + bean type by hand for each order */
function sticker(p,grind,roast,blend){
  const bx=on=>`<i class="bx${on?" on":""}" aria-hidden="true"></i>`,r=roast!==undefined?roast:(p.blend?null:p.roast);
  if(blend===undefined)blend=p.blend||"";
  p={...p,blend};
  return `<div class="stk" role="img" aria-label="Premium Extra: ${[r>=4?"Dark":r===3?"Medium":"",grind||"",blend==="gold"?"Gold":blend==="lm"?"Light/Medium":""].filter(Boolean).join(", ")}">
    <b class="stk-t">Premium Extra</b>
    <div class="stk-g"><span>Roast Level</span>${bx(r>=4)}<em>Dark</em>${bx(r===3)}<em>Medium</em>
      <span>Bean Type</span>${bx(grind==="whole")}<em>Whole</em>${bx(grind==="ground"||grind==="dripgrind")}<em>Ground</em>
      <span>Blend</span>${bx(p.blend==="gold")}<em>Gold</em>${bx(p.blend==="lm")}<em>Light/Medium</em></div></div>`;
}
function prodArt(p){
  return `<div class="part"><span class="part-logo">${IMAGES.logo?`<img src="${esc(IMAGES.logo)}" alt="">`:""}</span>
    <span class="part-type">${typeName(p.type)}</span><b>${esc(tr(p.name))}</b>${p.roast?coins(p.roast):""}</div>`;
}
function photoFor(p,size,roast,grind){
  if(p.bySize&&p.bySize[size])return p.bySize[size];
  if(p.type==="coffee"&&CONFIG.BAGS_250){const b=CONFIG.BAGS_250[(roast||defRoast(p)||3)+"|"+(grind||"whole")];if(b)return b}
  return {image:p.image,back:p.back};
}
const prodImg=p=>p.image?`<img src="${esc(p.image)}" alt="${esc(tr(p.name))}" loading="lazy">`:prodArt(p);
const nb=x=>String(x).replace(/ /g,"\u00a0");
const img=(key,label,hint,cls="")=>`<div class="slot ${cls}" data-k="${key}">${slotHTML(IMAGES[key],label,hint)}</div>`;
function fillSlots(root=document){root.querySelectorAll("[data-img]").forEach(el=>{el.innerHTML=slotHTML(IMAGES[el.dataset.img],el.dataset.label)})}
const coins=n=>`<span class="coins" aria-label="${esc(t("roast"))} ${n}/5">${[1,2,3,4,5].map(i=>`<i class="coin ${i<=n?"":"off"}"></i>`).join("")}</span>`;
const hl=(a,b,sm,tag="h2")=>`<${tag} class="hl${sm?" sm":""}"><strong>${t(a)}</strong>${b?`<span>${t(b)}</span>`:""}</${tag}>`;

/* ---------- menu ---------- */
const MENU=[
 {k:"shop",route:"shop",items:[["mAll","mAllD","shop"],["mCoffee","mCoffeeD","shop--coffee"],["mDrip","mDripD","shop--drip"],["mCocoa","mCocoaD","shop--cocoa"],["mHow","mHowD","contact--help"],["mWholesale","mWholesaleD","outlets--wholesale"]]},
 {k:"plantation",route:"plantation",pages:["plantation","history"],items:[["mHistory","mHistoryD","history"],["mStory","mStoryD","plantation--story"],["mGrow","mGrowD","plantation--grow"],["mHarvest","mHarvestD","plantation--harvest"],["mNetwork","mNetworkD","outlets--network"]]},
 {k:"roastery",route:"roastery",items:[["mSteps","mStepsD","roastery--steps"],["mQuality","q2t","roastery--quality"],["mRoast","mRoastD","roastery--roast"],["mTaste","mTasteD","roastery--taste"],["mBeans","mBeansD","roastery--beans"]]},
 {k:"outlets",route:"outlets",items:[["mShops","mShopsD","outlets--shops"],["mCafe","mCafeD","outlets--cafe"],["mWholesale","mWholesaleD","outlets--wholesale"],["mNetwork","mNetworkD","outlets--network"]]},
 {k:"exhibitions",route:"exhibitions",items:[["mUpcoming","mUpcomingD","exhibitions--upcoming"],["mJingjai","mJingjaiD","exhibitions--jingjai"],["mPopup","mPopupD","exhibitions--popup"],["mTasting","mTastingD","exhibitions--tasting"]]},
 {k:"community",route:"community",items:[["mCommit","mCommitD","community--commit"],["mValues","mValuesD","community--values"],["mGallery","mGalleryD","community--gallery"]]},
 {k:"camp",route:"camp",items:[["mTents","mTentsD","camp--tents"],["mBook","mBookD","camp--book"],["mFind","mFindD","camp--find"]]},
 {k:"mCocoaP",route:"cocoa",items:[["mFruit","mFruitD","cocoa--fruit"],["mCocoaProc","mCocoaProcD","cocoa--process"],["mCacaoBeans","mCacaoBeansD","cocoa--beans"],["mCocoaPowder","mCocoaD","cocoa--powder"]]},
 {k:"contact",route:"contact",items:[["mDetails","mDetailsD","contact--details"],["mCafe","mCafeD","contact--cafe"],["mOffice","mOfficeD","contact--office"],["mHelp","mHelpD","contact--help"]]}
];
function renderNav(){
  $("#nav").innerHTML=MENU.map((m,i)=>`<li class="dd"><button class="nv" data-act="dd" data-route="${m.route}" aria-expanded="false" aria-controls="dd${i}">${t(m.k)}${CARET}</button>
       <div class="dd-panel" id="dd${i}"><div class="inner">${m.items.map(([a,b,h])=>`<a href="#${h}"><b>${t(a)}</b><small>${t(b)}</small></a>`).join("")}</div></div></li>`).join("");
  $("#langs").innerHTML=LANGS.map(l=>`<button data-lang="${l}" aria-pressed="${l===lang}" lang="${l==="zh"?"zh-Hans":l}" title="${LANG_NAME[l]}">${LANG_LABEL[l]}</button>`).join("");
  $("#mp-body").innerHTML=`
    <div class="mp-quick"><a class="btn" href="#shop">${t("orderOnline")}</a><a class="btn soft" href="${telHref(CONFIG.MOBILE)}">${t("callUs")}</a></div>
    <div class="mp-lang" role="group" aria-label="Language">${LANGS.map(l=>`<button data-lang="${l}" aria-pressed="${l===lang}">${LANG_NAME[l]}</button>`).join("")}</div>
    <div class="mp-group"><a href="#home"><b>${t("home")}</b></a></div>
    ${MENU.map(m=>`<div class="mp-group"><h3>${t(m.k)}</h3>${m.items.map(([a,b,h])=>`<a href="#${h}"><b>${t(a)}</b><small>${t(b)}</small></a>`).join("")}</div>`).join("")}`;
  const li=(h,k)=>`<li><a href="#${h}">${t(k)}</a></li>`;
  $("#foot-shop").innerHTML=li("shop","mAll")+li("shop--coffee","mCoffee")+li("shop--cocoa","mCocoa")+li("outlets--wholesale","mWholesale")+li("contact--help","mHow");
  $("#foot-co").innerHTML=li("history","hiKick")+li("plantation","plantation")+li("roastery","roastery")+li("outlets","outlets")+li("exhibitions","exhibitions")+li("community","community")+li("camp","camp")+li("cocoa","mCocoaP");
  $("#foot-contact").innerHTML=`<li><a href="${telHref(CONFIG.MOBILE)}">${esc(CONFIG.MOBILE)}</a></li><li><a href="mailto:${esc(CONFIG.EMAIL)}">${esc(CONFIG.EMAIL)}</a></li>`
    +(CONFIG.LINE_OA?`<li>LINE · ${esc(CONFIG.LINE_OA)}</li>`:"")+`<li><a href="${esc(CONFIG.FACEBOOK)}" target="_blank" rel="noopener">Facebook</a></li>`;
  $("#foot-domains").textContent=CONFIG.DOMAINS.join(" · ");
}
function closeDD(except){document.querySelectorAll(".dd.open").forEach(d=>{if(d!==except){d.classList.remove("open");d.firstElementChild.setAttribute("aria-expanded","false")}})}
function openMenu(){$("#mpanel").hidden=false;$(".burger").setAttribute("aria-expanded","true");document.body.style.overflow="hidden"}
function closeMenu(){$("#mpanel").hidden=true;$(".burger").setAttribute("aria-expanded","false");document.body.style.overflow=""}
/* show the menu button whenever the full menu doesn't fit on one line (e.g. longer Polish/Thai words) */
function fitNav(){
  const html=document.documentElement;
  html.classList.remove("compact");
  if(innerWidth<=820){html.classList.add("compact")}
  else{
    const bar=$(".bar"),nav=$("#nav"),mn=$(".mainnav");
    if(bar.scrollWidth>bar.clientWidth+1||nav.scrollWidth>mn.clientWidth+1)html.classList.add("compact");
  }
  document.documentElement.style.setProperty("--hdr",$("#hdr").offsetHeight+"px");
}

/* ---------- shared blocks ---------- */
function priceLabel(p){
  if(!sizesOf(p).length) return `<span class="price tbc">${t("sizesTbc")}</span>`;
  const ps=pricedSizes(p); if(!ps.length) return `<span class="price tbc">${t("tbc")}</span>`;
  return ps.length>1?`<span class="price">${t("from",baht(minPrice(p)))}</span>`:`<span class="price">${baht(p.sizes[ps[0]])}</span>`;
}
function optsLine(p){
  const bits=[];
  if(p.grind)bits.push(t("wholeOrGround"));
  if(sizesOf(p).length)bits.push(sizesOf(p).map(z=>nb(sizeLabel(z))).join(", "));
  return bits.join(" · ");
}
function card(p){
  const can=pricedSizes(p).length>0,origin=tr(p.notes).split(" · ").pop();
  if(p.type==="coffee"){const ph=photoFor(p,"250 g",defRoast(p),p.fixGrind||"whole");p={...p,image:ph.image,back:ph.back}}
  return `<article class="card">
    <a class="slot${p.back?" flip":""}" href="#p-${p.id}" aria-label="${esc(tr(p.name))}">${prodImg(p)}${p.back?`<img class="back" src="${esc(p.back)}" alt="" loading="lazy">`:""}${p.image&&tagOf(p)?`<span class="chip">${esc(tagOf(p))}</span>`:""}</a>
    <div class="cb">
      <div class="type">${typeName(p.type)}</div>
      <h3><a href="#p-${p.id}">${esc(tr(p.name))}</a></h3>
      <p class="notes">${esc(origin)}</p>
      ${sizesOf(p).length?`<p class="opts">${sizesOf(p).map(z=>nb(sizeLabel(z))).join(" · ")}</p>`:""}
      <div class="crow">${priceLabel(p)}
        ${can?`<button class="btn sm" data-act="quick" data-id="${p.id}">${t("addShort")}</button>`:`<a class="btn sm out" href="#p-${p.id}">${t("view")}</a>`}</div>
    </div></article>`;
}
function shipLine(){
  const b=[`<span>${t("nation")}</span>`];
  if(CONFIG.SHIP_FEE!=null)b.push(`<span>${t("shipFee",CONFIG.SHIP_FEE)}</span>`);
  if(CONFIG.FREE_SHIP_OVER!=null)b.push(`<span>${t("shipFree",CONFIG.FREE_SHIP_OVER)}</span>`);
  if(CONFIG.FREE_SHIP_KG!=null)b.push(`<span>${t("shipFreeKg",CONFIG.FREE_SHIP_KG)}</span>`);
  if(CONFIG.PICKUP)b.push(`<span>${t("pick")}</span>`);
  return `<div class="shipline">${b.join("<span aria-hidden='true'>·</span>")}</div>`;
}
function phead(imgKey,kick,a,b,p,cls=""){
  return `<section class="phead${cls?" "+cls:""}">${img(imgKey,"","")}<div class="wrap"><div class="kicker">${t(kick)}</div>
    <h1><strong>${t(a)}</strong>${b?`<span>${t(b)}</span>`:""}</h1>${p?`<p>${t(p)}</p>`:""}</div></section>`;
}
const eb=k=>`<div class="kicker">${t(k)}</div>`;
const subnav=items=>`<nav class="subnav" aria-label="On this page"><div class="wrap">${items.map(([k,h])=>`<a href="#${h}">${t(k)}</a>`).join("")}</div></nav>`;
function altitudeFigure(){
  /* scale: y = 290 − metres × 0.13  →  600 m = 212,  1,800 m = 56 */
  return `<figure>
    <svg viewBox="0 0 600 300" role="img" aria-label="${esc(t("altLegend"))}">
      <rect class="band-a" x="80" y="56" width="520" height="156"/>
      <path class="r-back" d="M80 290 L80 196 C130 160 160 128 205 116 C245 106 265 76 305 70 C345 64 370 112 410 106 C450 100 480 82 520 92 C555 100 580 122 600 132 L600 290Z"/>
      <ellipse class="mist-e" cx="260" cy="150" rx="150" ry="13"/><ellipse class="mist-e" cx="490" cy="168" rx="120" ry="10"/>
      <path class="r-front" d="M80 290 L80 244 C120 226 150 206 200 210 C250 214 275 176 325 174 C375 172 400 204 450 200 C500 196 540 214 600 208 L600 290Z"/>
      <line class="lvl" x1="80" y1="56" x2="600" y2="56"/><line class="lvl" x1="80" y1="212" x2="600" y2="212"/>
      <text class="lbl" x="70" y="61" text-anchor="end">1,800 m</text><text class="lbl" x="70" y="217" text-anchor="end">600 m</text>
    </svg>
    <figcaption class="legend"><i></i>${t("altLegend")}</figcaption></figure>`;
}
const condTags=()=>`<div class="tags">${["k1","k2","k3","k4"].map(k=>`<span class="tag"><i class="coin"></i>${t(k)}</span>`).join("")}</div>`;
const STEP_LBL=["Picking","Washing","Sun drying","Roasting"];
const procList=()=>`<ol class="psteps">${[1,2,3,4].map(i=>`<li><div class="slot">${slotHTML(IMAGES["step"+i],STEP_LBL[i-1])}</div><span class="num">0${i}</span><b>${t("pr"+i+"t")}</b><span>${t("pr"+i+"p")}</span></li>`).join("")}</ol>`;
const commitBand=(id,btn)=>`<section class="commit-band"${id?` id="${id}"`:""}><div class="wrap">
  <div><div class="kicker">${t("comKick")}</div><h2>${t("comA")}<span>${t("comB")}</span></h2></div>
  <div><p>${t("comP")}</p>${btn?`<a class="btn ghost" href="#community">${t("community")}</a>`:""}</div></div></section>`;
function cafeCard(id,photo="cafeDeck",campBtn=true){
  const dir=CONFIG.CAFE_MAP||(CONFIG.CAFE_ADDRESS?mapUrl("Akha Arabica Coffee, "+CONFIG.CAFE_ADDRESS):"");
  return `<article class="loc"${id?` id="${id}"`:""}>${img(photo,"Akha Arabica Coffee mountain café")}
    <div class="info"><div class="kicker">${t("cafeKick")}</div><h3>${t("cafeTitle")}</h3>
      <p style="color:var(--soft)">${t("cafeP")}</p>
      <dl>${CONFIG.CAFE_ADDRESS?`<dt>${t("addrK")}</dt><dd>${esc(CONFIG.CAFE_ADDRESS)}</dd>`:CONFIG.CAFE_MAP?`<dt>${t("mapK")}</dt><dd><a href="${esc(CONFIG.CAFE_MAP)}" target="_blank" rel="noopener">${t("mapV")}</a></dd>`:""}
        <dt>${t("mFind")}</dt><dd>${t("callDir")}: <a href="${telHref(CONFIG.MOBILE)}">${esc(CONFIG.MOBILE)}</a></dd>
        ${CONFIG.CAFE_HOURS?`<dt>${t("hoursK")}</dt><dd>${esc(CONFIG.CAFE_HOURS)}</dd>`:""}
        <dt>${t("pickupK")}</dt><dd>${t("pickupV")}</dd></dl>
      <p style="font-size:15px;color:var(--soft)">${t("noCityShop")}</p>
      <div class="row">${dir?`<a class="btn blue" href="${esc(dir)}" target="_blank" rel="noopener">${t("directions")}</a>`:`<a class="btn blue" href="${telHref(CONFIG.MOBILE)}">${t("callUs")}</a>`}${campBtn?`<a class="btn soft" href="#camp">${t("camp")}</a>`:""}</div>
    </div></article>`;
}
function mapFrame(){
  const live=CONFIG.CAFE_EMBED&&/^https?:$/.test(location.protocol)&&!/claude|anthropic|localhost/.test(location.hostname);
  const open=`<a class="map-open" href="${esc(CONFIG.CAFE_MAP)}" target="_blank" rel="noopener">${PIN}<span>${t("openMaps")}</span></a>`;
  if(live)return `<div class="mapbox"><iframe src="${esc(CONFIG.CAFE_EMBED)}" title="Akha Camp map" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>${open}</div>`;
  return `<a class="mapbox drawn" href="${esc(CONFIG.CAFE_MAP)}" target="_blank" rel="noopener" aria-label="${esc(t("openMaps"))}">
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="420" fill="#E8EEE4"/>
      <path d="M0 300 C120 250 190 290 300 240 S500 200 600 230 V420 H0Z" fill="#D7E3D0"/>
      <path d="M0 340 C140 310 260 350 380 300 S540 290 600 310 V420 H0Z" fill="#C9DAC0"/>
      <path d="M-20 120 C80 140 150 90 240 120 S420 190 620 150" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
      <path d="M-20 120 C80 140 150 90 240 120 S420 190 620 150" fill="none" stroke="#F2C94C" stroke-width="5" stroke-linecap="round"/>
      <path d="M300 420 C290 340 330 300 300 230 S250 170 300 126" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <path d="M90 230 l40-60 l40 60z M150 250 l50-80 l50 80z M420 270 l45-70 l45 70z" fill="#B7CCAE"/>
      <g transform="translate(300 214)"><ellipse cx="0" cy="34" rx="26" ry="8" fill="#000" opacity=".15"/>
        <path d="M0 30 C-6 18 -28 2 -28 -18 A28 28 0 0 1 28 -18 C28 2 6 18 0 30Z" fill="#A9342B"/><circle cy="-18" r="10" fill="#fff"/></g>
    </svg>
    <span class="map-label"><b>${t("camp")}</b><small>${t("visWhere").split(" · ")[1]||""}</small></span>
    <span class="map-open">${PIN}<span>${t("openMaps")}</span></span></a>`;
}
function visitBlock(withCamp=true){
  return `<div class="visit">
    <div class="ft">${eb("visKick")}${hl("visA","visB")}<p>${t("visP")}</p>
      <dl class="vdl"><dt>${t("whereK")}</dt><dd>${t("visWhere")}</dd>
        ${CONFIG.CAFE_HOURS?`<dt>${t("hoursK")}</dt><dd>${esc(CONFIG.CAFE_HOURS)}</dd>`:""}
        <dt>${t("mobileK")}</dt><dd><a href="${telHref(CONFIG.MOBILE)}">${esc(CONFIG.MOBILE)}</a></dd>
        <dt>${t("pickupK")}</dt><dd>${t("pickupV")}</dd></dl>
      <div class="row"><a class="btn" href="${esc(CONFIG.CAFE_MAP)}" target="_blank" rel="noopener">${t("directions")}</a>${withCamp?`<a class="btn out" href="#camp--book">${t("mBook")}</a>`:""}</div></div>
    ${mapFrame()}</div>`;
}
function officeCard(id){
  return `<article class="loc"${id?` id="${id}"`:""}>${img("packed","Akha Arabica Coffee bags")}
    <div class="info"><div class="kicker">${t("officeLbl")}</div><h3>${esc(CONFIG.OFFICE_NAME)}</h3>
      <dl><dt>${t("addrK")}</dt><dd>${esc(CONFIG.OFFICE_ADDRESS)}</dd>
        <dt>${t("postalK")}</dt><dd>${esc(CONFIG.POSTAL)}</dd>
        <dt>${t("telK")}</dt><dd><a href="${telHref(CONFIG.TEL_FAX)}">${esc(CONFIG.TEL_FAX)}</a></dd></dl>
      <div class="row"><a class="btn soft" href="${mapUrl(CONFIG.OFFICE_ADDRESS)}" target="_blank" rel="noopener">${t("directions")}</a></div>
    </div></article>`;
}
function flowDiagram(){
  const node=(b,s,main)=>`<div class="node${main?" main":""}"><b>${b}</b>${s?`<small>${s}</small>`:""}</div>`;
  return `<div class="flow">
    <div class="fcol"><h3><i>1</i>${t("nGrow")}</h3>${node(t("o1"),t("plantation"))}${node(t("o2"),t("plantation"))}${node(t("o3"),t("o3p"))}</div>
    <div class="farrow">${ARROW}</div>
    <div class="fcol"><h3><i>2</i>${t("nRoast")}</h3>${node(t("nRoastery"),t("nRoasteryD"),1)}</div>
    <div class="farrow">${ARROW}</div>
    <div class="fcol"><h3><i>3</i>${t("nReach")}</h3>${node(t("nMarkets"),t("nMarketsD"))}${node("Airport Plaza","")}${node(t("kHotel"),t("nHotelsD"))}
      ${node(t("cafeKick")+" · "+t("camp"),t("nCafeD"))}${node(t("exhibitions"),t("exhibitionsD"))}${node(t("kOnline"),t("onlineD"))}${node(t("mWholesale"),t("nWholesaleD"))}</div>
  </div>`;
}
const kindKey=k=>k==="hotel"?"kHotel":k==="mall"?"kMall":k==="abroad"?"kAbroad":"kMarket";
function storeCard(o){
  return `<article class="store">
    <div class="store-pic">${img(o.photo,tr(o.name))}${o.photo2?`<span class="inset">${img(o.photo2,tr(o.place))}</span>`:""}</div>
    <div class="store-info${o.photo2?" has-inset":""}"><div class="kicker">${t(kindKey(o.kind))}</div><h3>${esc(tr(o.name))}</h3>
      ${o.place?`<p class="place">${PIN}<span>${esc(tr(o.place))}</span></p>`:""}
      ${o.about?`<p>${esc(tr(o.about))}</p>`:""}
      ${o.cities?`<ul class="cities">${o.cities.map(c=>`<li><a href="${esc(gmaps("Tops "+c.en))}" target="_blank" rel="noopener">${PIN}${esc(tr(c))}</a></li>`).join("")}</ul>`:""}
      ${o.address?`<p class="addr">${esc(tr(o.address))}</p>`:""}
      ${o.map&&!o.cities?`<div class="row"><a class="btn blue" href="${esc(o.map)}" target="_blank" rel="noopener">${t("directions")}</a></div>`:""}</div></article>`;
}
function outletCards(){
  const row=(ic,name,kind,extra)=>`<div class="outlet"><span class="ic">${ic}</span><div><b>${name}</b>${kind&&kind!==name?`<span>${kind}</span>`:""}${extra||""}</div></div>`;
  return `<div class="outlets">${OUTLETS.filter(o=>!o.photo).map(o=>row(IC[o.kind]||IC.market,esc(tr(o.name)),[o.place?tr(o.place):"",t(kindKey(o.kind))].filter((v,i,a)=>v&&v!==tr(o.name)&&a.indexOf(v)===i).map(esc).join(" · "),
      o.map?`<a class="mlink" href="${esc(o.map)}" target="_blank" rel="noopener">${t("seeStore")} →</a>`:"")).join("")}
    ${row(IC.online,`<a href="#shop">${t("onlineName")}</a>`,`${t("kOnline")} · ${t("onlineD")}`)}</div>`;
}
const shelves=()=>`<figure class="shelves">${img("shelf1",t("shelfCap"))}${img("shelf2",t("shelfCap"))}<figcaption>${t("shelfCap")}</figcaption></figure>`;

/* ---------- forms (camp booking, wholesale) ---------- */
let formDone={};
function postToEmail(payload){
  if(!CONFIG.ORDER_ENDPOINT)return Promise.resolve();
  return fetch(CONFIG.ORDER_ENDPOINT,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
}
/* ---------- bean quality (cupping report, 83.0 points) ---------- */
function qualityBlock(){
  const bars=[["aFra",7.5],["aFla",7.5],["aAft",7.5],["aAci",7.25],["aBod",8],["aBal",7.5],["aOve",7.75]];
  const num=v=>v.toFixed(2).replace(/0$/,""), w=v=>Math.round((v-6)/4*100);
  const chips=ks=>ks.map(k=>`<span class="cq-chip">${t(k)}</span>`).join("");
  return `<div class="cq">
    <div class="cq-l"><button type="button" class="cq-doc" data-act="zoom" aria-label="${esc(t("cqReport")+" – "+t("zoomHint"))}">${img("cupReport",t("cqReport"))}
        <span class="cq-zoom"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5M11 8v6M8 11h6"/></svg>${t("zoomHint")}</span></button>
      <figure class="cq-photo">${img("cupTable",t("cqCap"))}<figcaption>${t("cqCap")}</figcaption></figure></div>
    <div class="cq-r">${eb("cqKick")}${hl("cqA","cqB")}<p>${t("cqP")}</p>
      <div class="cq-score"><div class="cq-num"><b>83.0</b><span>${t("cqOutOf")}</span></div><div><span>${t("cqScore")}</span><strong>${t("cqGrade")}</strong></div></div>
      <ul class="cq-bars">${bars.map(([k,v])=>`<li><span>${t(k)}</span><i><em style="width:${w(v)}%"></em></i><b>${num(v)}</b></li>`).join("")}</ul>
      <div class="cq-tens"><span class="kicker">${t("cqPerfect")}</span><div>${["aUni","aCle","aSwe"].map(k=>`<span class="cq-pill">${t(k)} <b>10</b></span>`).join("")}<span class="cq-pill">${t("aDef")} <b>0</b></span></div></div>
      <div class="cq-notes"><div><span class="kicker">${t("cqNotes")}</span><div>${chips(["fn1","fn2","fn3","fn4","fn5"])}</div></div>
        <div><span class="kicker">${t("cqFeel")}</span><div>${chips(["fe1","fe2","fe3","fe4","fe5","fe6"])}</div></div></div>
      <p class="cq-src">${t("cqSrc")}</p></div>
  </div>`;
}
function okBox(kind,text){
  const ln=lineUrl(text);
  return `<div class="okbox" role="status"><b>${t(kind==="camp"?"bookOk":"enqOk")}</b>
    <div class="row" style="display:flex;flex-wrap:wrap;gap:10px">${ln?`<a class="btn" href="${ln}" target="_blank" rel="noopener">LINE</a>`:""}
    <a class="btn blue" href="${telHref(CONFIG.MOBILE)}">${t("callUs")}</a><button class="btn soft" data-act="copytxt" data-v="${esc(text)}">${t("copy")}</button></div></div>`;
}
function campForm(){
  if(formDone.camp) return okBox("camp",formDone.camp);
  const today=new Date().toISOString().slice(0,10);
  return `<form id="camp-form" novalidate>
    <label>${t("name")}<input id="b-name" autocomplete="name"></label>
    <div class="row2"><label>${t("phone")}<input id="b-phone" type="tel" inputmode="tel" autocomplete="tel"></label><label>${t("line")}<input id="b-line"></label></div>
    <label>${t("emailReq")}<input id="b-email" type="email" autocomplete="email"></label>
    <div class="row2"><label>${t("checkIn")}<input id="b-date" type="date" min="${today}"></label><label>${t("days")}<input id="b-days" type="number" min="1" max="30" value="1" inputmode="numeric"></label></div>
    <label>${t("people")}<input id="b-people" type="number" min="1" max="${CONFIG.CAMP_MAX_PEOPLE}" value="1" inputmode="numeric"></label>
    <label>${t("note")}<textarea id="b-note" rows="2"></textarea></label>
    <p id="b-est" style="font-weight:700"></p>
    <p class="err" id="b-err" hidden></p>
    <button class="btn block" type="submit">${t("sendBook")}</button></form>`;
}
function updateEstimate(){
  const el=$("#b-est"); if(!el)return;
  if(CONFIG.CAMP_PRICE==null){el.textContent="";return}
  const d=Math.max(1,+$("#b-days").value||1), p=Math.max(1,+$("#b-people").value||1);
  el.textContent=`${t("estimate")}: ${baht(CONFIG.CAMP_PRICE*d*p)}`;
}
function submitCamp(){
  const v=id=>$(id).value.trim(), err=$("#b-err");
  const b={name:v("#b-name"),phone:v("#b-phone").replace(/[\s-]/g,""),line:v("#b-line"),email:v("#b-email"),date:v("#b-date"),days:Math.max(1,+v("#b-days")||1),people:Math.max(1,+v("#b-people")||0),note:v("#b-note")};
  if(!b.name||!b.phone||!b.email||!b.date||!+v("#b-people")){err.textContent=t("reqBook");err.hidden=false;return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email)){err.textContent=t("emailBad");err.hidden=false;return}
  if(!/^\+?\d{9,15}$/.test(b.phone)){err.textContent=t("phoneBad");err.hidden=false;return}
  const total=CONFIG.CAMP_PRICE!=null?CONFIG.CAMP_PRICE*b.days*b.people:null;
  const now=new Date(); b.id="CAMP-"+now.toISOString().slice(2,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  const text=[`Akha Camp booking request ${b.id}`,`${b.name} · ${b.phone}${b.line?" · LINE "+b.line:""}${b.email?" · "+b.email:""}`,`Arrival: ${b.date} · Nights: ${b.days} · People/tents: ${b.people}`,total!=null?`Estimated total: ${baht(total)}`:"",b.note?`Note: ${b.note}`:""].filter(Boolean).join("\n");
  postToEmail({type:"camp",created:now.toISOString(),language:lang,...b,estimate:total}).catch(()=>{});
  formDone.camp=text; $("#camp-slot").innerHTML=okBox("camp",text);
}
function enqForm(){
  if(formDone.wholesale) return okBox("wholesale",formDone.wholesale);
  return `<form id="enq-form" novalidate>
    <div class="row2"><label>${t("name")}<input id="w-name" autocomplete="name"></label><label>${t("business")}<input id="w-biz" autocomplete="organization"></label></div>
    <div class="row2"><label>${t("phone")}<input id="w-phone" type="tel" inputmode="tel" autocomplete="tel"></label><label>${t("emailOpt")}<input id="w-email" type="email" autocomplete="email"></label></div>
    <label>${t("message")}<textarea id="w-msg" rows="3"></textarea></label>
    <p class="err" id="w-err" hidden></p>
    <button class="btn block" type="submit">${t("sendEnq")}</button></form>`;
}
function submitEnq(){
  const v=id=>$(id).value.trim(), err=$("#w-err");
  const w={name:v("#w-name"),business:v("#w-biz"),phone:v("#w-phone").replace(/[\s-]/g,""),email:v("#w-email"),message:v("#w-msg")};
  if(!w.name||(!w.phone&&!w.email)){err.textContent=t("reqEnq");err.hidden=false;return}
  if(w.phone&&!/^\+?\d{9,15}$/.test(w.phone)){err.textContent=t("phoneBad");err.hidden=false;return}
  const text=[`Akha Arabica Coffee wholesale enquiry`,`${w.name}${w.business?" · "+w.business:""}`,[w.phone,w.email].filter(Boolean).join(" · "),w.message].filter(Boolean).join("\n");
  postToEmail({type:"wholesale",created:new Date().toISOString(),...w}).catch(()=>{});
  formDone.wholesale=text; $("#enq-slot").innerHTML=okBox("wholesale",text);
}

/* ---------- pages ---------- */
const PAGES={
home(){
  const vid=IMAGES.heroVideo;
  const more=(k,imgKey,href)=>`<a class="xcard" href="#${href}">${img(imgKey,"")}<b>${t(k)}</b><small>${t(k+"D")}</small></a>`;
  return `<section class="hero">
    ${vid?`<video class="hv" id="hv" autoplay muted loop playsinline preload="auto" poster="${esc(IMAGES.heroPoster||IMAGES.cafeDeck)}" aria-hidden="true"><source src="${esc(vid)}" type="video/mp4"></video>`:`<img class="hv" src="${esc(IMAGES.heroPoster||IMAGES.cafeDeck)}" alt="">`}
    <div class="shade"></div>
    <div class="wrap inner">${eb("heroKick")}
      <h1><strong>${t("heroA")}</strong><span>${t("heroB")}</span></h1><p>${t("heroP")}</p>
      <div class="cta"><a class="btn" href="#shop">${t("shopNow")}</a><a class="btn ghost" href="#camp">${t("heroCamp")}</a></div></div>
    <div class="seal" aria-hidden="true"><div><span>${t("sealTop")}</span><b>${t("sealYear")}</b></div></div>
    ${vid?`<button class="hv-btn" data-act="hvtoggle" aria-label="${esc(t("pauseVid"))}">${PAUSE}</button>`:""}
  </section>
  <section class="facts"><div class="wrap"><ul>
    <li><b>100%</b><span>${t("f1l")}</span></li><li><b>${t("f2v")}</b><span>${t("f2l")}</span></li>
    <li><b>${t("f3v")}</b><span>${t("f3l")}</span></li><li><b>${t("sealYear")}</b><span>${t("f4l")}</span></li></ul></div></section>
  <section class="sec band-sand quality-sec" id="s-cupping"><div class="wrap">${qualityBlock()}</div></section>
  <section class="sec"><div class="wrap">
    <div class="head-row"><div>${eb("featKick")}${hl("featA","featB")}</div><a class="btn out" href="#shop">${t("seeAll")}</a></div>
    <div class="grid">${PRODUCTS.map(card).join("")}</div>
  </div></section>
  <section class="sec band"><div class="wrap feat">
    <div class="fpic">${img("plantation","Coffee cherries with misty mountains")}<span class="fbadge">${slotHTML(IMAGES.logo,"Akha Arabica Coffee")}</span></div>
    <div class="ft">${eb("whoKick")}${hl("whoA","whoB")}<p class="lead">${t("storyP1")}</p><p>${t("storyP2")}</p>
      <a class="btn" href="#plantation--story">${t("readStory")}</a></div>
  </div></section>
  <section class="sec hist-home" id="s-history"><div class="wrap feat rev">
    <figure class="fpic hist-pic"><a href="#history">${img("hist1",t("hiCap1"))}</a><figcaption>${t("hiCap1")}</figcaption></figure>
    <div class="ft">${eb("hiKick")}${hl("hiA","hiB")}<p class="lead">${t("hiHomeP")}</p>
      <div class="hist-years"><span><b>${t("yRoyal")}</b>${t("f4l")}</span><span><b>${t("yCo")}</b>Akha Coffee Co., Ltd.</span></div>
      <a class="btn" href="#history">${t("hiMore")}</a></div>
  </div></section>
  <section class="sec dark"><div class="wrap">
    <div class="head-row"><div>${eb("procKick")}${hl("pcA","pcB")}</div><a class="btn ghost" href="#roastery">${t("roastery")}</a></div>
    ${procList()}
  </div></section>
  <section class="sec"><div class="wrap feat rev">
    <div class="fpic natural">${img("posterBag","Akha Arabica Coffee Premium Extra bag in the mountains")}</div>
    <div class="ft"><div class="kicker">Premium Extra</div>${hl("pxA","pxB")}<p>${t("stkP")}</p>${sticker({roast:3},"whole")}
      <a class="btn" href="#shop--coffee">${t("shopNow")}</a></div>
  </div></section>
  <section class="sec band"><div class="wrap alt">${altitudeFigure()}
    <div class="txt">${eb("plantation")}${hl("plHeadA","plHeadB")}<p>${t("altP")}</p>${condTags()}<a class="btn out" href="#plantation">${t("plantation")}</a></div>
  </div></section>
  <section class="sec"><div class="wrap feat">
    <div class="fpic land">${img("metaMall","Meta Mall and Rimping Supermarket, Chiang Mai")}</div>
    <div class="ft">${eb("ouKick")}${hl("ouA","ouB")}<p>${t("ouP")}</p>
      <ul class="olist">${OUTLETS.map(o=>`<li>${PIN}<span>${esc(tr(o.name))}</span></li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#outlets">${t("outlets")}</a><a class="btn out" href="#exhibitions">${t("exhibitions")}</a></div></div>
  </div></section>
  <section class="sec band-sand"><div class="wrap feat rev">
    <div class="cpics light"><figure class="cg main">${img("cocoaTree",t("capTree"))}<figcaption>${t("capTree")}</figcaption></figure>
      <figure class="cg sub">${img("cocoaBeans",t("capBeans"))}<figcaption>${t("capBeans")}</figcaption></figure></div>
    <div class="ft">${eb("ckKick")}${hl("hcA","hcB")}<p>${t("hcP")}</p>
      <ul class="ticks">${["cu1","cu2","cu3","fr2"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#cocoa">${t("hcBtn")}</a><a class="btn out" href="#p-cocoa-powder">${t("shopCocoa")}</a></div></div>
  </div></section>
  <section class="sec band"><div class="wrap">
    <div class="head-c">${eb("exKick")}${hl("exA","exB")}</div>
    <div class="xgrid">${more("roastery","heroPoster","roastery")}${more("exhibitions","jjBooth","exhibitions")}${more("community","headdress","community")}${more("mWholesale","bagsCafe","outlets--wholesale")}</div>
  </div></section>
  ${commitBand("",1)}
  <section class="sec band-sand camp-home"><div class="wrap feat rev">
    <div class="cpics light"><figure class="cg main">${img("tent",t("capTents"))}<figcaption>${t("capTents")}</figcaption></figure>
      <figure class="cg sub">${img("campDeck",t("capDeck"))}<figcaption>${t("capDeck")}</figcaption></figure></div>
    <div class="ft">${eb("caKick")}${hl("tentsA","tentsB")}<p>${t("campBandP")}</p>
      <ul class="ticks">${["inc1","inc2","inc3","inc4"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#camp--book">${t("mBook")}</a><a class="btn out" href="#camp">${t("camp")}</a></div></div>
  </div></section>
  <section class="sec visit-sec"><div class="wrap">${visitBlock()}</div></section>`;
},
shop(){
  const types=[...new Set(PRODUCTS.map(p=>p.type))];
  let list=PRODUCTS.filter(p=>filter==="all"||p.type===filter);
  if(sortBy!=="feat") list=[...list].sort((a,b)=>{const x=minPrice(a),y=minPrice(b);if(x==null)return 1;if(y==null)return -1;return sortBy==="low"?x-y:y-x});
  return `<section class="plain-head"><div class="wrap">${eb("shop")}${hl("shopA","shopB",0,"h1")}${shipLine()}<p class="domestic">${t("domestic")}</p></div></section>
  <section class="sec" style="padding-top:36px"><div class="wrap">
    <div class="tools">
      <div class="chips" role="group" aria-label="Filter">${[["all","all"],...types.map(x=>[x,x==="cocoa"?"typeCocoa":x==="drip"?"typeDrip":"typeCoffee"])].map(([v,k])=>`<button class="chip" data-act="filter" data-v="${v}" aria-pressed="${filter===v}">${t(k)}</button>`).join("")}</div>
      <label class="sortbox" for="sort">${t("sort")}<select id="sort" data-act="sort">
        <option value="feat" ${sortBy==="feat"?"selected":""}>${t("sortFeat")}</option><option value="low" ${sortBy==="low"?"selected":""}>${t("sortLow")}</option><option value="high" ${sortBy==="high"?"selected":""}>${t("sortHigh")}</option></select></label>
    </div>
    ${list.length?`<div class="grid shop-grid">${list.map(card).join("")}${filter==="all"?`<a class="promo" href="#outlets--shops">${img("metaMall","")}<span class="tx"><span class="kicker">${t("outlets")}</span><b>${t("alsoStores")}</b><small>${t("mShopsD")}</small><span class="go">${t("mShops")} →</span></span></a>`:""}</div>`:`<p class="empty">${t("noMatch")}</p>`}
  </div></section>`;
},
product(id){
  const p=prod(id);
  if(!p) return `<section class="sec"><div class="wrap empty"><p>${t("notFound")}</p><a class="btn" href="#shop">${t("shopNow")}</a></div></section>`;
  const sizes=sizesOf(p);
  const st=pick[id]||(pick[id]={size:pricedSizes(p)[0]||sizes[0]||null,grind:p.fixGrind||(p.grind?CONFIG.GRINDS[0]:null),roast:defRoast(p),blend:p.type==="coffee"?(p.blend||""):null,qty:1});
  const rz=st.roast||p.roast;
  const price=st.size?p.sizes[st.size]:null;
  const ph=photoFor(p,st.size,st.roast,st.grind);
  return `<div class="wrap"><div class="crumb-l"><a href="#shop">${t("shop")}</a> / <a href="#shop--${p.type}">${typeName(p.type)}</a> / ${esc(tr(p.name))}</div>
  <section class="pp">
    <div class="pgal"><div class="slot" id="pmain">${ph.image?`<img src="${esc(st.img||ph.image)}" alt="${esc(tr(p.name))}">`:prodImg(p)}${p.image&&tagOf(p)?`<span class="chip">${esc(tagOf(p))}</span>`:""}</div>
      ${ph.image&&ph.back?`<div class="thumbs">${[ph.image,ph.back].map((src,i)=>`<button data-act="pimg" data-id="${id}" data-v="${esc(src)}" aria-pressed="${src===(st.img||ph.image)}" aria-label="${i?t("viewBack"):t("viewFront")}"><img src="${esc(src)}" alt=""></button>`).join("")}</div>`:""}</div>
    <div class="info">
      ${eb("type"+(p.type==="drip"?"Drip":p.type==="cocoa"?"Cocoa":"Coffee"))}
      <h1>${esc(tr(p.name))}</h1>
      <p class="pnotes">${esc(tr(p.notes))}</p>
      ${price!=null?`<div class="price-big">${baht(price)}</div>`:""}
      ${rz?`<div class="roast">${coins(rz)} ${roastName(rz)}</div>`:""}
      <p class="desc">${esc(tr(p.about))}</p>
      ${p.roasts?`<div class="opt"><span class="lbl">${t("roastK")}</span><div class="seg" role="group" aria-label="${esc(t("roastK"))}">
        ${[...p.roasts].sort((a,b)=>b-a).map(r=>`<button data-act="roast" data-id="${id}" data-v="${r}" aria-pressed="${r===st.roast}"><b>${roastName(r)}</b></button>`).join("")}</div></div>`:""}
      ${p.grind?`<div class="opt"><span class="lbl">${t("grind")}</span><div class="seg" role="group" aria-label="${esc(t("grind"))}">
        ${CONFIG.GRINDS.map(g=>`<button data-act="grind" data-id="${id}" data-v="${g}" aria-pressed="${g===st.grind}"><b>${t(g)}</b></button>`).join("")}</div></div>`:""}
      ${p.type==="coffee"&&CONFIG.BLENDS?`<div class="opt"><span class="lbl">${t("blendK")}</span><div class="seg" role="group" aria-label="${esc(t("blendK"))}">
        ${CONFIG.BLENDS.map(b=>`<button data-act="blend" data-id="${id}" data-v="${b}" aria-pressed="${b===st.blend}"><b>${b?blendName(b):t("bNone")}</b></button>`).join("")}</div></div>`:""}
      ${sizes.length?`<div class="opt"><span class="lbl">${t("size")}</span><div class="seg" role="group" aria-label="${esc(t("size"))}">
        ${sizes.map(z=>`<button data-act="size" data-id="${id}" data-v="${esc(z)}" aria-pressed="${z===st.size}"><b>${esc(sizeLabel(z))}</b><small>${p.sizes[z]!=null?baht(p.sizes[z]):t("tbc")}</small></button>`).join("")}</div></div>`
        :`<p class="note">${t("sizesTbc")}</p>`}
      ${price!=null?`<div class="buyrow">
        <div class="stepper" aria-label="${esc(t("qty"))}"><button data-act="pqty" data-id="${id}" data-d="-1" aria-label="−">−</button><span>${st.qty}</span><button data-act="pqty" data-id="${id}" data-d="1" aria-label="+">+</button></div>
        <button class="btn" data-act="add" data-id="${id}">${t("add")} · ${baht(price*st.qty)}</button>
        <button class="btn blue" data-act="buynow" data-id="${id}">${t("buyNow")}</button></div>`
       :`<div class="buyrow"><a class="btn blue" href="#contact--details">${t("askPrice")}</a></div>`}
      ${p.type==="coffee"?`<div class="mark">${sticker(p,st.grind,st.roast,st.blend)}<div><b>${t("stkKick")}</b><p>${t("stkP")}</p></div></div>`:""}
      <ul class="pnote"><li>${t("payNote")}</li><li>${t("pickNote")}</li></ul>
    </div>
  </section>
  ${PRODUCTS.length>1?`<section style="padding-bottom:80px"><h2 class="hl sm" style="margin-bottom:26px"><strong>${t("more")}</strong></h2>
    <div class="grid">${PRODUCTS.filter(x=>x.id!==id).slice(0,4).map(card).join("")}</div></section>`:""}</div>`;
},
plantation(){
  const fam=tr(FAMILY_STORY);
  return `${phead("sunrise","plKick","plHeadA","plHeadB","plHeroP","sun")}
  ${subnav([["mHistory","history"],["mStory","plantation--story"],["mGrow","plantation--grow"],["mHarvest","plantation--harvest"],["mNetwork","outlets--network"]])}
  <section class="sec" id="s-story"><div class="wrap story2">
    <div class="ft">${eb("stKick")}${hl("stA","stB")}<p class="lead">${t("storyP1")}</p><p>${t("storyP2")}</p></div>
    <aside class="tlcard">${eb("tlKick")}
      <ol class="tl">${fam?`<li><b>${t("tlFamily")}</b>${esc(fam)}</li>`:""}<li><b>${t("yRoyal")}</b>${t("tl1")}</li><li><b>${t("yCo")}</b>${t("tl0")}</li><li><b>${t("tlNow")}</b>${t("tl2")}</li></ol>
      <a class="btn out" href="#history">${t("hiMore")}</a></aside>
  </div></section>
  <section class="sec band" id="s-grow"><div class="wrap">
    <div class="head-c">${eb("orgKick")}${hl("orgA","orgB")}<p>${t("orgP")}</p></div>
    <div class="origins">
      <div class="origin"><span class="on">01</span><b>${t("o1")}</b><span>${t("o1p")}</span></div>
      <div class="origin"><span class="on">02</span><b>${t("o2")}</b><span>${t("o2p")}</span></div>
      <div class="origin"><span class="on">03</span><b>${t("o3")}</b><span>${t("o3p")}</span></div></div>
    <div class="alt" style="margin-top:64px">${altitudeFigure()}<div class="txt"><p>${t("altP")}</p><p>${t("altP2")}</p>${condTags()}</div></div>
  </div></section>
  <section class="sec" id="s-harvest"><div class="wrap stack">
    <div class="feat"><div class="fpic land">${img("harvest","Coffee cherries")}</div>
      <div class="ft">${eb("hvKick")}${hl("hvA","hvB")}<p>${t("hvP")}</p><p>${t("hvP2")}</p></div></div>
    <div class="feat rev"><figure class="fpic tall cb-fig">${img("cherryBean",t("cbCap2"))}<figcaption>${t("cbCap2")}</figcaption></figure>
      <div class="ft">${eb("cbKick2")}${hl("cbA2","cbB2")}<p>${t("cbP2")}</p></div></div>
    <div class="feat"><div class="fpic">${img("plantation","Coffee cherries with misty mountains")}</div>
      <div class="ft">${eb("plFeatKick")}${hl("plA","plB")}<p>${t("plP3")}</p><p>${t("fairP")}</p><p class="gfarm">${t("greenFarm")}</p>
      <a class="btn out" href="#outlets--network">${t("seeNetwork")}</a></div></div>
  </div></section>`;
},
history(){
  return `<section class="plain-head hist-head"><div class="wrap">${eb("hiKick")}${hl("hiA","hiB",0,"h1")}<p class="lead">${t("hiLead")}</p></div></section>
  <section class="sec"><div class="wrap feat">
    <figure class="fpic hist-pic">${img("hist1",t("hiCap1"))}<figcaption>${t("hiCap1")}</figcaption></figure>
    <div class="ft"><p class="lead">${t("hiP1")}</p><p>${t("hiP2")}</p><p>${t("hiP3")}</p></div>
  </div></section>
  <section class="sec band-sand"><div class="wrap hist-row">
    <figure class="fpic hist-pic">${img("hist2",t("hiCap2"))}<figcaption>${t("hiCap2")}</figcaption></figure>
    <figure class="fpic hist-pic">${img("hist3",t("hiCap3"))}<figcaption>${t("hiCap3")}</figcaption></figure>
    <aside class="tlcard">${eb("tlKick")}
      <ol class="tl"><li><b>${t("yRoyal")}</b>${t("tl1")}</li><li><b>${t("yCo")}</b>${t("tl0")}</li><li><b>${t("tlNow")}</b>${t("tl2")}</li></ol></aside>
  </div></section>
  <section class="sec"><div class="wrap head-c">${eb("whoKick")}${hl("whoA","whoB")}<p>${t("storyP2")}</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center"><a class="btn" href="#shop">${t("shopNow")}</a><a class="btn out" href="#plantation">${t("plantation")}</a></div></div></section>`;
},
roastery(){
  return `${phead("heroPoster","rhKick","rhA","rhB","rhP")}
  ${subnav([["mSteps","roastery--steps"],["mQuality","roastery--quality"],["mRoast","roastery--roast"],["mTaste","roastery--taste"],["mBeans","roastery--beans"]])}
  <section class="sec" id="s-steps"><div class="wrap"><div class="head-c">${eb("procKick")}${hl("pcA","pcB")}</div>${procList()}</div></section>
  <section class="sec band" id="s-quality"><div class="wrap"><div class="head-c">${eb("qcKick")}${hl("qcA","qcB")}</div>
    <div class="qc">${[["dryingBeans","q1"],["moisture","q2"],["greenBeans","q3"]].map(([k,q])=>`<figure class="qcard">${img(k,t(q+"t"))}<figcaption><b>${t(q+"t")}</b><span>${t(q+"p")}</span></figcaption></figure>`).join("")}</div></div></section>
  <section class="sec band-sand quality-sec" id="s-cupping"><div class="wrap">${qualityBlock()}</div></section>
  <section class="sec" id="s-roast"><div class="wrap feat">
    <div class="fpic">${img("packed","Packed Akha Arabica Coffee bags")}</div>
    <div class="ft">${eb("rsKick")}${hl("rsA","rsB")}<p>${t("rsP")}</p><p>${t("pr4p")}</p></div></div></section>
  <section class="sec dark" id="s-taste"><div class="wrap feat rev">
    <div class="fpic">${img("espresso",t("capEsp"))}</div>
    <div class="ft">${eb("tasteKick")}${hl("tasteA","tasteB")}<p>${t("tasteP")}</p>
      <ul class="notes4">${["ts1","ts2","ts3","ts4"].map((k,i)=>`<li><span>0${i+1}</span>${t(k)}</li>`).join("")}</ul></div></div></section>
  <section class="sec" id="s-beans"><div class="wrap beans2">
    <div class="ft">${eb("bnKick")}${hl("bnA","bnB")}<ul class="ticks">${["b1","b2","b3","b4","b5","b6"].map(k=>`<li>${t(k)}</li>`).join("")}</ul></div>
    <div class="gradecard">${eb("gradesK")}<p>${t("gradesP")}</p>
      <div class="grades"><div>Peaberry</div><div>Premium AA</div><div>Premium A</div><div>Premium B</div></div></div></div></section>`;
},
outlets(){
  return `${phead("bagsRow","ouKick","ouA","ouB","ouP")}
  ${subnav([["mCafe","outlets--cafe"],["mShops","outlets--shops"],["mFranchise","outlets--franchise"],["mWholesale","outlets--wholesale"],["mNetwork","outlets--network"]])}
  <section class="sec" id="s-cafe"><div class="wrap">${visitBlock()}</div></section>
  <section class="sec band" id="s-shops"><div class="wrap">
    <div class="head-row"><div>${eb("mShops")}${hl("storesA","storesB")}<p>${t("buyP")}</p></div></div>
    <div class="stores">${OUTLETS.filter(o=>o.photo).map(storeCard).join("")}</div>
    <div class="also">${eb("alsoAt")}${outletCards()}</div></div></section>
  <section class="sec" id="s-franchise"><div class="wrap feat">
    <div class="fpic land">${img("franchise",t("frCap"))}</div>
    <div class="ft">${eb("frKick")}${hl("frA","frB")}<p>${t("frP")}</p><p class="cap-s">${t("frCap")}</p></div></div></section>
  <section class="sec band-sand" id="s-wholesale"><div class="wrap feat">
    <div class="ft">${eb("whKick")}${hl("whA","whB")}<p>${t("whP")}</p>
      <ul class="ticks">${["mCoffee","mDrip","mCocoa","bnKick"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
      <p>${t("salesK")}: <a href="mailto:${esc(CONFIG.SALES_EMAIL)}">${esc(CONFIG.SALES_EMAIL)}</a></p></div>
    <div class="formcard"><h3>${t("enqTitle")}</h3><div id="enq-slot">${enqForm()}</div></div>
  </div></section>
  <section class="sec band" id="s-network"><div class="wrap"><div class="head-c">${eb("nwKick")}${hl("nwA","nwB")}<p>${t("nwP")}</p></div>${flowDiagram()}</div></section>`;
},
exhibitions(){
  const fig=(k,c,cls="")=>`<figure class="cg ${cls}">${img(k,t(c))}<figcaption>${t(c)}</figcaption></figure>`;
  const CAL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  const events=EVENTS.map(e=>`<article class="event"><span class="ev-ic">${CAL}</span><div><b>${esc(tr(e.name))}</b>
      <span class="ev-meta">${esc(tr(e.dates))}${e.place?` · ${esc(tr(e.place))}`:""}</span>
      ${e.map?`<a class="mlink" href="${esc(e.map)}" target="_blank" rel="noopener">${t("seeStore")} →</a>`:""}</div></article>`).join("");
  return `${phead("tasting1","exhKick","exhA","exhB","exhP")}
  ${subnav([["mUpcoming","exhibitions--upcoming"],["mJingjai","exhibitions--jingjai"],["mPopup","exhibitions--popup"],["mTasting","exhibitions--tasting"]])}
  <section class="sec" id="s-intro"><div class="wrap feat">
    <div class="ft">${eb("exIntroKick")}${hl("exIntroA","exIntroB")}<p>${t("exIntroP")}</p>
      <ol class="nlist">${[1,2,3].map(i=>`<li><span>0${i}</span><div><b>${t("ex"+i)}</b><small>${t("ex"+i+"p")}</small></div></li>`).join("")}</ol></div>
    <div class="fpic tall">${img("jjBamboo2",t("capBamboo2"))}</div>
  </div></section>
  <section class="sec band" id="s-upcoming"><div class="wrap">
    ${events?`<div class="head-c">${eb("upKick")}${hl("upA","upB")}</div><div class="events">${events}</div>`:
    `<div class="up-box"><span class="ev-ic">${CAL}</span><div>${eb("upKick")}<h2 class="up-h">${t("upA")} ${t("upB")}</h2><p>${t("upNone")}</p></div>
      <div class="row"><a class="btn" href="${esc(CONFIG.FACEBOOK)}" target="_blank" rel="noopener">${t("upFb")}</a><a class="btn out" href="#exhibitions--invite">${t("inviteUs")}</a></div></div>`}
  </div></section>
  <section class="sec" id="s-jingjai"><div class="wrap feat">
    <div class="collage">${fig("jjBooth","capJjBooth")}<span class="inset">${img("jjSign",t("capJjSign"))}</span></div>
    <div class="ft">${eb("jjKick")}${hl("jjA","jjB",1)}<p>${t("jjP")}</p>
      <dl class="evdl"><dt>${t("whereK")}</dt><dd>${t("jjWhere")}</dd><dt>${t("typeK")}</dt><dd>${t("jjType")}</dd>
        <dt>${t("orgK")}</dt><dd>${t("jjOrg")}</dd><dt>${t("boothK")}</dt><dd>${t("jjBoothV")}</dd></dl>
      <p class="ev-note">${t("jjNote")}</p></div>
  </div></section>
  <section class="sec band" id="s-popup"><div class="wrap feat rev">
    <div class="ex-pics">${fig("jjWood","capWood")}${fig("jjBamboo","capBamboo")}</div>
    <div class="ft">${eb("puKick")}${hl("puA","puB")}<p>${t("puP")}</p>
      <div class="venues">${eb("venuesK")}<ul class="olist">${["venue1","venue2","venue3"].map(v=>`<li>${PIN}<span>${t(v)}</span></li>`).join("")}</ul></div></div>
  </div></section>
  <section class="sec" id="s-tasting"><div class="wrap feat">
    <div class="ft">${eb("taKick")}${hl("taA","taB")}<p>${t("taP")}</p><a class="btn out" href="#outlets--shops">${t("mShops")}</a></div>
    <div class="ex-pics">${fig("tasting2","capT2")}${fig("topsFront","capTops")}</div>
  </div></section>
  <section class="commit-band" id="s-invite"><div class="wrap">
    <div>${eb("exCtaKick")}<h2>${t("exCtaA")}<span>${t("exCtaB")}</span></h2></div>
    <div><p>${t("exCtaP")}</p><div class="row"><a class="btn" href="#outlets--wholesale">${t("sendEnq")}</a><a class="btn ghost" href="${telHref(CONFIG.MOBILE)}">${t("callUs")}</a></div></div></div></section>`;
},
community(){
  return `${phead("headdress","comKick","comA","comB","comHeroP")}
  ${subnav([["mCommit","community--commit"],["mValues","community--values"],["mGallery","community--gallery"]])}
  <section class="sec" id="s-commit"><div class="wrap feat">
    <div class="ft">${eb("mCommit")}${hl("cmA","cmB")}<p class="lead">${t("comP")}</p><p>${t("fairP")}</p></div>
    <div class="fpic land">${img("farmer","Among the coffee cherries")}</div></div></section>
  <section class="sec band" id="s-values"><div class="wrap"><div class="head-c">${eb("valKick")}${hl("valA","valB")}</div>
    <div class="vals">${[1,2,3,4].map(i=>`<div class="val"><span class="vn">0${i}</span><b>${t("c"+i+"k")}</b><span>${t("c"+i)}</span></div>`).join("")}</div></div></section>
  <section class="sec" id="s-gallery"><div class="wrap"><div class="head-c">${eb("galKick")}${hl("galA","galB")}</div>
    <div class="gallery">${[["headdress","Akha headdress at the shop counter"],["sunrise",t("capSunrise")],["drinks","Iced drinks with a mountain view"],["yellow","Yellow coffee cherries"],["tent",t("capTents")],["cocoa1","Cacao pods"],["green","Green coffee cherries"],["cafeNight",t("capNight")]].map(([k,l])=>img(k,l)).join("")}</div></div></section>`;
},
camp(){
  const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${d}</svg>`;
  const INC=[["inc1",sv('<path d="M3 20h18M6 20c0-4 2-7 6-11 4 4 6 7 6 11"/><path d="M12 9v11"/>')],["inc2",sv('<path d="M6 3h8v6H6zM5 9h14a6 6 0 0 1-6 6h-2l1 6H8l1-6"/>')],
    ["inc3",sv('<path d="M4 4h6a4 4 0 0 1 4 4v1"/><path d="M10 12h8M11 15l-1 2M14 15v3M17 15l1 2M12 19l-1 2M16 19l1 2"/>')],["inc4",sv('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>')],["inc5",sv('<path d="M3 20h18M5 20c0-3 1-6 2-8M9 20c0-4 0-8 1-11M13 20c0-4 1-8 3-10M17 20c0-2 1-5 2-7"/>')]];
  const cap=(k,c)=>`<figure class="cg">${img(k,t(c))}<figcaption>${t(c)}</figcaption></figure>`;
  const price=`<div class="pricecard">${CONFIG.CAMP_PRICE!=null?`<span class="p">${baht(CONFIG.CAMP_PRICE)}</span>`:`<span class="p tbc">${t("tbc")}</span>`}<small>${t("perPersonDay")}</small></div>`;
  return `${phead("campDeck","caKick","caA","caB","caP","low")}
  ${subnav([["mTents","camp--tents"],["mBook","camp--book"],["mFind","camp--find"]])}
  <section class="sec" id="s-tents"><div class="wrap camp">
    <div class="camp-info">${eb("mTents")}${hl("tentsA","tentsB")}<p>${t("campIntro")}</p>
      <ul class="ticks">${["ca1","ca2","ca3"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
      <div class="price-row">${price}<a class="btn" href="#camp--book">${t("mBook")}</a></div></div>
    <div class="camp-gal">${cap("tent","capTents")}${cap("campDeck","capDeck")}${cap("campSign","capSign")}</div>
  </div></section>
  <section class="sec band" id="s-incl"><div class="wrap"><div class="head-c">${eb("inclK")}</div>
    <ul class="incl5">${INC.map(([k,ic])=>`<li><span class="ic">${ic}</span>${t(k)}</li>`).join("")}</ul></div></section>
  <section class="sec" id="s-book"><div class="wrap book">
    <div class="formcard"><h3>${t("bookTitle")}</h3><p style="color:var(--soft)">${t("bookP")}</p><div id="camp-slot">${campForm()}</div></div>
    <aside class="book-side">${img("cafeNight",t("capNight"),"","pic")}${price}
      ${eb("howKick")}
      <ol class="hw">${["hw1","hw2","hw3"].map((k,i)=>`<li><i>${i+1}</i><span>${t(k)}</span></li>`).join("")}</ol>
      <p class="hw-call">${t("callUs")}: <a href="${telHref(CONFIG.MOBILE)}">${esc(CONFIG.MOBILE)}</a></p></aside>
  </div></section>
  <section class="sec band" id="s-find"><div class="wrap"><div class="head-row"><div>${eb("findKick")}</div></div>${cafeCard(null,"campHouse",false)}<div style="margin-top:clamp(32px,4vw,56px)">${mapFrame()}</div></div></section>`;
},
cocoa(){
  const steps=[["cocoaPile","cc1"],["cocoa1","cc2"],["cocoa2","cc3"],["cocoaMix","ccM"],["cocoaNibs","cc4"]];
  const vids=(typeof COCOA_VIDEOS!=="undefined"?COCOA_VIDEOS:[]).filter(v=>v&&v.src);
  return `${phead("cocoaTree","ckKick","ckA","ckB","ckP")}
  ${subnav([["mFruit","cocoa--fruit"],["mCocoaProc","cocoa--process"],["mCacaoBeans","cocoa--beans"],["mCocoaPowder","cocoa--powder"]])}
  <section class="sec" id="s-fruit"><div class="wrap feat">
    <div class="cpics light"><figure class="cg main">${img("cocoaTree",t("capTree"))}<figcaption>${t("capTree")}</figcaption></figure>
      <figure class="cg sub">${img("cocoa1",t("capPod"))}<figcaption>${t("capPod")}</figcaption></figure></div>
    <div class="ft">${eb("frKick")}${hl("frA","frB")}<p class="lead">${t("frP")}</p><p>${t("cc1p")}</p>
      <ul class="ticks">${["fr1","fr2","fr3","fr4"].map(k=>`<li>${t(k)}</li>`).join("")}</ul></div>
  </div></section>
  <section class="sec band-sand" id="s-process"><div class="wrap">
    <div class="head-c">${eb("cpKick")}${hl("cpA","cpB")}<p>${t("cpP")}</p></div>
    <ol class="psteps five">${steps.map(([k,c],i)=>`<li><div class="slot">${k==="cocoaMix"&&IMAGES.cocoaMix?`<video src="${esc(IMAGES.cocoaMix)}" poster="${esc(IMAGES.cocoaMixPoster||"")}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(t(c))}"></video>`:slotHTML(IMAGES[k],t(c))}</div><span class="num">0${i+1}</span><b>${t(c)}</b><span>${t(c+"p")}</span></li>`).join("")}</ol>
  </div></section>
  ${vids.length?`<section class="sec" id="s-videos"><div class="wrap">
    <div class="head-c">${eb("vidKick")}${hl("vidA","vidB")}</div>
    <div class="vids">${vids.map(v=>`<figure class="vid"><video src="${esc(v.src)}" ${v.poster?`poster="${esc(v.poster)}"`:""} controls playsinline preload="metadata"></video>${v.cap?`<figcaption>${esc(tr(v.cap))}</figcaption>`:""}</figure>`).join("")}</div>
  </div></section>`:""}
  <section class="sec dark" id="s-beans"><div class="wrap feat rev">
    <div class="fpic sq">${img("cocoaBeans",t("capBeans"))}</div>
    <div class="ft">${eb("mCacaoBeans")}${hl("cbA","cbB")}<p class="lead" style="color:#fff">${t("cbP")}</p>
      <a class="btn" href="#p-cocoa-powder">${t("shopCocoa")}</a></div>
  </div></section>
  <section class="sec" id="s-powder"><div class="wrap feat">
    <div class="fpic">${img("cocoaLabel","Akha Arabica Coffee 100% cocoa powder")}</div>
    <div class="ft">${eb("mCocoaPowder")}${hl("coA","coB")}<p class="lead">${t("coP")}</p><p>${t("cuP")}</p>
      <ul class="ticks">${["cu1","cu2","cu3","fr2"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
      <div class="row"><a class="btn" href="#p-cocoa-powder">${t("shopCocoa")}</a><a class="btn out" href="#outlets--wholesale">${t("mWholesale")}</a></div>
      <p class="small-note">${t("cuWh")} <a href="#outlets--wholesale">${t("sendEnq")} →</a></p></div>
  </div></section>`;
},
contact(){
  const a4=CONFIG.SHIP_FEE!=null&&CONFIG.FREE_SHIP_KG!=null?t("a4fee",CONFIG.SHIP_FEE,CONFIG.FREE_SHIP_KG):CONFIG.SHIP_FEE==null?t("a4none"):[t("shipFee",CONFIG.SHIP_FEE),CONFIG.FREE_SHIP_OVER!=null?t("shipFree",CONFIG.FREE_SHIP_OVER):""].filter(Boolean).join(" · ");
  const box=(k,v,href,ext,v2)=>`<div class="cbox"><div class="kicker">${t(k)}</div><b>${href?`<a href="${esc(href)}"${ext?' target="_blank" rel="noopener"':""}>${esc(v)}</a>`:esc(v)}</b>${v2?`<b><a href="mailto:${esc(v2)}">${esc(v2)}</a></b>`:""}<button class="copy" data-act="copytxt" data-v="${esc(v)}">${t("copyBtn")}</button></div>`;
  return `${phead("cafeSunset","ctKick","ctA","ctB","ctS")}
  ${subnav([["mDetails","contact--details"],["mCafe","contact--cafe"],["mOffice","contact--office"],["mHelp","contact--help"]])}
  <section class="sec" id="s-details"><div class="wrap"><div class="contact-strip">
    ${box("mobileK",CONFIG.MOBILE,telHref(CONFIG.MOBILE))}${box("telK",CONFIG.TEL_FAX,telHref(CONFIG.TEL_FAX))}
    ${box("emailK",CONFIG.EMAIL,"mailto:"+CONFIG.EMAIL,0,CONFIG.EMAIL_2)}
    ${box("salesK",CONFIG.SALES_EMAIL,"mailto:"+CONFIG.SALES_EMAIL)}
    <div class="cbox"><div class="kicker">${CONFIG.LINE_OA?t("social"):"Facebook"}</div><b><a href="${esc(CONFIG.FACEBOOK)}" target="_blank" rel="noopener">akhacoffee.info</a></b>${CONFIG.LINE_OA?`<b><a href="${esc(lineUrl("Hello Akha Arabica Coffee"))}" target="_blank" rel="noopener">LINE ${esc(CONFIG.LINE_OA)}</a></b>`:""}</div>
    ${CONFIG.CAFE_MAP?`<div class="cbox"><div class="kicker">${t("mapK")}</div><b><a href="${esc(CONFIG.CAFE_MAP)}" target="_blank" rel="noopener">${t("camp")}</a></b><a class="copy" href="${esc(CONFIG.CAFE_MAP)}" target="_blank" rel="noopener">${t("openMap")}</a></div>`:""}
  </div></div></section>
  <section class="sec band" id="s-cafe"><div class="wrap locs">${cafeCard(null,"cafeFront")}<div id="s-office">${officeCard()}</div></div><div class="wrap" style="margin-top:clamp(32px,4vw,56px)">${mapFrame()}</div></section>
  <section class="sec" id="s-help"><div class="wrap faqwrap">
    <div class="ft">${eb("faqKick")}${hl("faqA","faqB")}<p>${t("ctS")}</p><a class="btn out" href="${telHref(CONFIG.MOBILE)}">${t("callUs")}</a></div>
    <div class="faq">${[["q1",t("a1")],["q2",t("a2")],["q3",t("a3")],["q4",a4],["q5",t("a5")],["q6",t("a6")],["q7",t("a7",CONFIG.SALES_EMAIL)]].map(([q,a],i)=>`<details ${i===0?"open":""}><summary>${t(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div></section>`;
},
checkout(){
  if(!cart.length) return `<section class="sec"><div class="wrap empty"><p>${t("empty")}</p><a class="btn" href="#shop">${t("shopNow")}</a></div></section>`;
  const d=store.get("akha_customer",{});
  const pickChosen=CONFIG.PICKUP&&d.m==="pickup";
  return `<section class="plain-head"><div class="wrap"><div class="steps-ind"><span>${t("stepCart")}</span><i></i><b>${t("stepDetails")}</b><i></i><span>${t("stepPay")}</span></div>
    <h1 class="hl sm"><strong>${t("checkout")}</strong></h1></div></section>
  <div class="wrap"><section class="co">
    <form id="co-form" novalidate>
      <fieldset><legend>${t("contactK")}</legend>
        <label>${t("name")}<input id="f-name" autocomplete="name" value="${esc(d.name)}"></label>
        <div class="row2"><label>${t("phone")}<input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(d.phone)}"></label>
        <label>${t("line")}<input id="f-line" value="${esc(d.line)}"></label></div>
        <label>${t("emailReq")}<input id="f-email" type="email" autocomplete="email" value="${esc(d.email)}"></label></fieldset>
      <fieldset><legend>${t("delivery")}</legend><p class="dom-note">${t("domestic")}</p>
        ${CONFIG.PICKUP?`<label class="radio"><input type="radio" name="m" id="m-ship" data-act="method" ${pickChosen?"":"checked"}><span>${t("mShip")}<small>${t("nation")}</small></span></label>
          <label class="radio"><input type="radio" name="m" id="m-pick" data-act="method" ${pickChosen?"checked":""}><span>${t("mPick")}<small>${t("noCityShop")}</small></span></label>`:""}
        <div id="addr-block" style="display:grid;gap:12px" ${pickChosen?"hidden":""}>
          <label>${t("addr")}<input id="f-addr" autocomplete="street-address" value="${esc(d.addr)}"></label>
          <label>${t("district")}<input id="f-dist" value="${esc(d.dist)}"></label>
          <div class="row2"><label>${t("province")}<input id="f-prov" autocomplete="address-level1" value="${esc(d.prov)}"></label>
          <label>${t("zip")}<input id="f-zip" inputmode="numeric" autocomplete="postal-code" value="${esc(d.zip)}"></label></div></div>
        <label>${t("note")}<textarea id="f-note" rows="2"></textarea></label></fieldset>
      ${CONFIG.BANK?`<fieldset><legend>${t("payK")}</legend>
        <label class="radio"><input type="radio" name="pay" id="pay-pp" ${d.pay==="bank"?"":"checked"}><span>${t("payPP")}<small>${t("payPPd")}</small></span></label>
        <label class="radio"><input type="radio" name="pay" id="pay-bank" ${d.pay==="bank"?"checked":""}><span>${t("payBank")}<small>${esc(tr(CONFIG.BANK.name))} · ${esc(CONFIG.BANK.holder)}</small></span></label></fieldset>`:""}
      <p class="err" id="err" hidden></p>
      <button class="btn block" type="submit" style="padding-block:19px">${t("toPay")} →</button>
      <p class="dom-note" style="text-align:center">${t("nextSlip")}</p>
    </form>
    <aside class="summary"><div class="kicker">${t("summary")}</div>${cartLines(false)}<div id="co-sum">${sumHTML(totals(pickChosen))}</div></aside>
  </section></div>`;
},
order(){
  if(!lastOrder) return `<section class="sec"><div class="wrap empty"><p>${t("noOrder")}</p><a class="btn" href="#shop">${t("shopNow")}</a></div></section>`;
  const o=lastOrder, demo=!CONFIG.PROMPTPAY_ID, ln=lineUrl(orderText(o));
  return `<div class="wrap"><section class="paybox">
    <div class="steps-ind" style="justify-content:center"><span>${t("stepCart")}</span><i></i><span>${t("stepDetails")}</span><i></i><b>${t("stepPay")}</b></div>
    ${o.pending?`<h1 class="hl sm"><strong>${t("payTitle")}</strong></h1><p>${t("payP")}</p>`
      :`<h1 class="hl sm"><strong>${t(o.withOrder?"underReview":"thanks")}</strong></h1><p>${t(o.withOrder?"orderDone":"placed")}</p>`}
    <div><div style="font-size:14px;color:var(--soft)">${t("orderNo")}</div><div class="order-id">${o.id}</div></div>
    ${o.pending?`
    ${o.payment==="Bank transfer"&&CONFIG.BANK?`<div class="bankbox">
      <span class="pp-l">${t("payBank")}</span>
      <div class="bk-amt"><span>${t("transferAmt")}</span><b>${baht(o.total)}</b></div>
      <dl><dt>${t("bankK")}</dt><dd>${esc(tr(CONFIG.BANK.name))}</dd>
        <dt>${t("accName")}</dt><dd>${esc(CONFIG.BANK.holder)}</dd>
        <dt>${t("accNo")}</dt><dd class="bk-no">${esc(CONFIG.BANK.number)}<button class="copy" data-act="copytxt" data-v="${esc(CONFIG.BANK.number.replace(/-/g,""))}">${t("copyBtn")}</button></dd>
        ${CONFIG.BANK.swift?`<dt>${t("swiftK")}</dt><dd>${esc(CONFIG.BANK.swift)}</dd>`:""}</dl>
      <p>${t("payBankHow")}</p></div>`:`<div class="qr-box"><span class="pp-l">PROMPTPAY</span><div id="qr"></div><span class="amt">${baht(o.total)}</span><span style="font-size:14px">${t("scan")}</span>${demo?'<span class="demo-tag">DEMO</span>':""}
      ${!demo&&CONFIG.PROMPTPAY_NAME?`<div class="acct"><span>${t("accName")}</span><b>${esc(CONFIG.PROMPTPAY_NAME)}</b><span>${CONFIG.PROMPTPAY_BANK==="Krungthai"?t("bankKT"):esc(CONFIG.PROMPTPAY_BANK||"")} · PromptPay ${esc(CONFIG.PROMPTPAY_ID.replace(/^(\d{3})(\d{3})(\d{4})$/,"$1-$2-$3"))}</span></div>`:""}</div>
    ${!demo&&CONFIG.PROMPTPAY_NAME?`<p style="font-size:15px;color:var(--soft)">${t("checkName")}</p>`:""}
    ${demo?`<p class="err">${t("demoQR")}</p>`:""}`}
    ${slipBox(o)}
    <a class="textlink" href="#checkout" style="justify-self:center">← ${t("changeDetails")}</a>`:`
    ${slipBox(o)}
    <button class="btn out block" data-act="copytxt" data-v="${esc(orderText(o))}">${t("copy")}</button>
    <a class="btn block" href="#shop">${t("keep")}</a>
    <a class="textlink" href="#home" style="justify-self:center">${t("backHome")}</a>`}
  </section></div>`;
}
};

/* ---------- picture zoom (cupping report) ---------- */
function openZoom(src,alt){
  closeZoom();const z=document.createElement("div");z.id="zoom";z.className="zoom";z.setAttribute("role","dialog");z.setAttribute("aria-modal","true");z.setAttribute("aria-label",alt||"");
  z.innerHTML=`<button class="zoom-x" data-act="zoom-close">✕ ${t("zoomClose")}</button><div class="zoom-in" data-act="zoom-close"><img src="${src}" alt="${esc(alt||"")}"></div>`;
  document.body.appendChild(z);document.body.style.overflow="hidden";z.querySelector(".zoom-x").focus();
}
function closeZoom(){const z=$("#zoom");if(z){z.remove();document.body.style.overflow=""}}

/* ---------- payment slip upload ---------- */
let slipData=null, slipErr="";
function slipBox(o){
  if(o.slipSent) return `<div class="slipbox done" role="status"><b>${t(o.withOrder?"orderDoneBox":"slipOk")}</b></div>`;
  return `<div class="slipbox" id="slipbox">
    <h2>${t(o.pending?"slipK2":"slipK")}</h2><p>${t(o.pending?"slipP2":"slipP")}</p>
    <label class="slip-pick"><input type="file" id="slip-file" accept="image/*">
      ${slipData?`<img src="${slipData}" alt="">`:`<span class="ic" aria-hidden="true">＋</span>`}<span class="tx">${t(slipData?"slipChange":"slipPick")}</span></label>
    <p class="err" id="slip-err" ${slipErr?"":"hidden"}>${slipErr}</p>
    <button class="btn block" id="slip-send" data-act="slipsend" style="padding-block:18px">${t(o.pending?"place":"slipSend")}</button>
    ${CONFIG.SLIP_EMAIL&&(!o.pending||slipErr===t("slipFail"))?`<div class="slip-or"><span>${t("slipOr")}</span><div class="slipmail"><b>${esc(CONFIG.SLIP_EMAIL)}</b><button class="copy" data-act="copytxt" data-v="${esc(CONFIG.SLIP_EMAIL)}">${t("copyBtn")}</button></div></div>`:""}
  </div>`;
}
function readSlip(file){
  return new Promise((ok,no)=>{
    if(!file||!/^image\//.test(file.type||"image/"))return no(new Error("type"));
    const r=new FileReader();
    r.onload=()=>{const im=new Image();im.onload=()=>{
        const m=1600,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");
        c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
        const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
        ok(c.toDataURL("image/jpeg",.85))};
      im.onerror=()=>no(new Error("type"));im.src=r.result};
    r.onerror=no;r.readAsDataURL(file);
  });
}
function sendSlip(){
  if(!lastOrder)return;
  if(!slipData){slipErr=t("slipNeed");render(false);return}
  const b=$("#slip-send");if(b){b.textContent=t("slipSending");b.style.pointerEvents="none";b.style.opacity=".7"}
  const o=lastOrder;
  if(o.pending){   // order + slip are sent together, in one email to the shop
    const {pending,slipSent,withOrder,...order}=o;
    postToEmail({...order,created:new Date().toISOString(),status:"Slip received",slip:slipData})
      .then(()=>{lastOrder.pending=false;lastOrder.slipSent=true;lastOrder.withOrder=true;store.set("akha_last_order",lastOrder);
        cart=[];save();slipData=null;slipErr="";render(false);window.scrollTo(0,0)})
      .catch(()=>{slipErr=t("slipFail");render(false)});
    return;
  }
  postToEmail({type:"slip",id:o.id,created:new Date().toISOString(),language:lang,name:o.customer.name,email:o.customer.email,total:o.total,image:slipData})
    .then(()=>{lastOrder.slipSent=true;store.set("akha_last_order",lastOrder);slipData=null;slipErr="";render(false)})
    .catch(()=>{slipErr=t("slipFail");render(false)});
}

/* ---------- cart ---------- */
function totals(pickup){
  const sub=cart.reduce((a,l)=>a+priceOf(l.id,l.size)*l.qty,0);
  let ship=CONFIG.SHIP_FEE;
  if(pickup||sub===0||(CONFIG.FREE_SHIP_OVER!=null&&sub>=CONFIG.FREE_SHIP_OVER)||(CONFIG.FREE_SHIP_KG!=null&&cartKg()>=CONFIG.FREE_SHIP_KG))ship=0;
  return {sub,ship,total:sub+(ship||0),shipTBC:ship==null};
}
function sumHTML(x){
  return `<div class="sum"><div><span>${t("subtotal")}</span><span>${baht(x.sub)}</span></div>
    <div><span>${t("shipping")}</span><span>${x.shipTBC?t("tbcShip"):x.ship?baht(x.ship):t("free")}</span></div>
    <div class="tot"><span>${t("total")}</span><span>${baht(x.total)}</span></div></div>`;
}
const lineOpts=l=>[sizeLabel(l.size),l.roast?roastName(l.roast):"",grindName(l.grind),l.blend?t("blendK")+": "+blendName(l.blend):""].filter(Boolean).join(" · ");
function cartLines(edit){
  return cart.map((l,i)=>{const p=prod(l.id);return `<div class="li">
    <div class="slot">${(()=>{const ph=photoFor(p,l.size,l.roast,l.grind);return ph.image?`<img src="${esc(ph.image)}" alt="${esc(tr(p.name))}">`:prodImg(p)})()}</div>
    <div><b>${esc(tr(p.name))}</b><small>${esc(lineOpts(l))}${edit?"":" × "+l.qty}</small>
      ${edit?`<div class="qty"><button data-act="cqty" data-i="${i}" data-d="-1" aria-label="−">−</button><span>${l.qty}</span><button data-act="cqty" data-i="${i}" data-d="1" aria-label="+">+</button><button class="rm" data-act="rm" data-i="${i}">${t("remove")}</button></div>`:""}</div>
    <b>${baht(priceOf(l.id,l.size)*l.qty)}</b></div>`}).join("");
}
function progress(sub){
  if(CONFIG.FREE_SHIP_KG!=null){const kg=cartKg(),pct=Math.min(100,Math.round(kg/CONFIG.FREE_SHIP_KG*100));
    return `<div class="progress"><span>${kg>=CONFIG.FREE_SHIP_KG?t("freeYes"):t("freeKgHint",kgTxt(CONFIG.FREE_SHIP_KG-kg))}</span><div class="trk"><i style="width:${pct}%"></i></div></div>`}
  if(CONFIG.FREE_SHIP_OVER==null)return "";
  const pct=Math.min(100,Math.round(sub/CONFIG.FREE_SHIP_OVER*100));
  return `<div class="progress"><span>${sub>=CONFIG.FREE_SHIP_OVER?t("freeYes"):t("freeHint",CONFIG.FREE_SHIP_OVER-sub)}</span><div class="trk"><i style="width:${pct}%"></i></div></div>`;
}
function renderDrawer(){
  if(!cart.length){$("#d-body").innerHTML=`<div class="empty"><p>${t("empty")}</p></div>`;$("#d-foot").innerHTML=`<a class="btn block" href="#shop" data-act="close-cart">${t("shopNow")}</a>`;return}
  const x=totals(false);
  $("#d-body").innerHTML=progress(x.sub)+cartLines(true);
  $("#d-foot").innerHTML=`${sumHTML(x)}<p class="dom-note">${t("domestic")}</p><a class="btn block" href="#checkout" data-act="close-cart">${t("goCheckout")}</a><button class="btn out block" data-act="close-cart">${t("keep")}</button>`;
}
function addToCart(id,size,grind,qty,roast,blend){
  if(priceOf(id,size)==null)return false;
  const key=[id,size,grind||"",roast||"",blend||""].join("|"),line=cart.find(l=>l.key===key);
  line?line.qty+=qty:cart.push({key,id,size,grind:grind||null,roast:roast||null,blend:blend||null,qty});
  save();toast(t("added"));return true;
}
function save(){
  store.set("akha_cart",cart);
  const n=cart.reduce((a,l)=>a+l.qty,0);
  $("#cart-count").textContent=n;$("#tab-count").textContent=n;$("#tab-count").hidden=!n;
  $("#cart-total").textContent=baht(totals(true).sub);
  renderDrawer();
}
function openCart(){$("#drawer").classList.add("open");$("#drawer").setAttribute("aria-hidden","false");$("#scrim").hidden=false;renderDrawer()}
function closeCart(){$("#drawer").classList.remove("open");$("#drawer").setAttribute("aria-hidden","true");$("#scrim").hidden=true}
const isPickup=()=>!!($("#m-pick")&&$("#m-pick").checked);

/* ---------- checkout ---------- */
function placeOrder(){
  const v=id=>$(id).value.trim(), pickup=isPickup(), err=$("#err");
  const c={name:v("#f-name"),phone:v("#f-phone").replace(/[\s-]/g,""),line:v("#f-line"),email:v("#f-email"),addr:v("#f-addr"),dist:v("#f-dist"),prov:v("#f-prov"),zip:v("#f-zip"),m:pickup?"pickup":"ship",pay:$("#pay-bank")&&$("#pay-bank").checked?"bank":"promptpay"};
  if(!c.name||!c.phone||!c.email||(!pickup&&(!c.addr||!c.prov||!c.zip))){err.textContent=t("required");err.hidden=false;return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.email)){err.textContent=t("emailBad");err.hidden=false;return}
  if(!/^\+?\d{9,15}$/.test(c.phone)){err.textContent=t("phoneBad");err.hidden=false;return}
  store.set("akha_customer",c);
  const x=totals(pickup),now=new Date();
  const id="AKH-"+now.toISOString().slice(2,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  lastOrder={type:"order",id,created:now.toISOString(),language:lang,customer:c,note:v("#f-note"),
    items:cart.map(l=>({product:prod(l.id).name.en,option:[l.size,l.roast?(l.roast>=4?"Dark":"Medium")+" roast":"",l.grind?S[l.grind][0]:"",l.blend?"Blend: "+(l.blend==="gold"?"Gold":"Light/Medium"):""].filter(Boolean).join(" · "),qty:l.qty,price:priceOf(l.id,l.size)})),
    subtotal:x.sub,shipping:x.shipTBC?"TBC":x.ship,total:x.total,payment:c.pay==="bank"?"Bank transfer":"PromptPay",status:"Awaiting payment",pending:true};
  store.set("akha_last_order",lastOrder);slipData=null;slipErr="";
  location.hash="order";   // the order is sent only when the slip is uploaded (see sendSlip)
}
function orderText(o){
  const c=o.customer;
  return [`Akha Arabica Coffee order ${o.id}`,...o.items.map(i=>`${i.qty} × ${i.product} (${i.option}) ${baht(i.price*i.qty)}`),
    `Shipping: ${o.shipping==="TBC"?"TBC":o.shipping?baht(o.shipping):"Free"}`,`Total: ${baht(o.total)}`,`Payment: ${o.payment||"PromptPay"}`,"",
    `${c.name} · ${c.phone}${c.line?" · LINE "+c.line:""}${c.email?" · "+c.email:""}`,c.m==="pickup"?"Pickup at the mountain café":`${c.addr}, ${c.dist}, ${c.prov} ${c.zip}`,o.note?`Note: ${o.note}`:""].filter(Boolean).join("\n");
}
function copyText(s){
  const ok=()=>toast(t("copied"));
  const fb=()=>{const ta=document.createElement("textarea");ta.value=s;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok()}catch(e){}ta.remove()};
  try{navigator.clipboard.writeText(s).then(ok).catch(fb)}catch(e){fb()}
}

/* ---------- PromptPay QR (Thai QR / EMVCo) ---------- */
function tlv(id,v){return id+String(v.length).padStart(2,"0")+v}
function crc16(s){let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++){c=(c&0x8000)?((c<<1)^0x1021):(c<<1);c&=0xFFFF}}return c.toString(16).toUpperCase().padStart(4,"0")}
function ppPayload(target,amount){
  const d=String(target).replace(/\D/g,"");
  const acct=d.length>=13?tlv("02",d):tlv("01",("0000000000000"+d.replace(/^0/,"66")).slice(-13));
  const p=tlv("00","01")+tlv("01",amount?"12":"11")+tlv("29",tlv("00","A000000677010111")+acct)+tlv("53","764")+(amount?tlv("54",amount.toFixed(2)):"")+tlv("58","TH")+"6304";
  return p+crc16(p);
}
function drawQR(){const el=$("#qr");if(!el||!lastOrder)return;
  try{el.innerHTML=QR.svg(ppPayload(CONFIG.PROMPTPAY_ID||"0000000000",lastOrder.total),220)}catch(e){el.textContent=t("scan")}}

/* ---------- header video ---------- */
const PAUSE='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
const PLAY='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>';
function setVidBtn(paused){const b=$(".hv-btn");if(!b)return;b.setAttribute("aria-label",t(paused?"playVid":"pauseVid"));b.innerHTML=paused?PLAY:PAUSE}
function startVideo(){
  const hv=$("#hv"); if(!hv)return;
  hv.muted=true;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){hv.removeAttribute("autoplay");hv.pause();setVidBtn(true);return}
  const p=hv.play(); if(p)p.catch(()=>{if(hv.isConnected&&hv.paused)setVidBtn(true)});
}

/* ---------- router ---------- */
let current="";
const ALIAS={"roastery--cocoa":"cocoa",chocolate:"cocoa",visit:"contact",help:"contact--help",story:"plantation--story",process:"roastery--steps",delivery:"contact--help"};
function render(scroll){
  let h=decodeURIComponent(location.hash.slice(1))||"home";
  if(ALIAS[h])h=ALIAS[h];
  let sec=null; if(h.includes("--"))[h,sec]=h.split("--");
  let page=h,arg=null;
  if(h.startsWith("p-")){page="product";arg=h.slice(2)}
  if(!PAGES[page])page="home";
  if(page==="shop"&&scroll)filter=["coffee","drip","cocoa"].includes(sec)?sec:"all";
  $("#app").innerHTML=PAGES[page](arg);
  if(page==="order")drawQR();
  if(page==="home")startVideo();
  if(page==="camp")updateEstimate();
  const pk=page==="product"||page==="checkout"||page==="order"?"shop":page,grp=MENU.find(m=>(m.pages||[m.route]).includes(pk)),navKey=grp?grp.route:pk;
  document.querySelectorAll("[data-route]").forEach(a=>a.dataset.route===navKey?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  const ttl={shop:"shop",plantation:"plantation",history:"hiKick",roastery:"roastery",outlets:"outlets",exhibitions:"exhibitions",community:"community",camp:"camp",cocoa:"mCocoaP",contact:"contact",checkout:"checkout",order:"stepPay"};
  document.title=page==="product"&&prod(arg)?`${tr(prod(arg).name)} · Akha Arabica Coffee`:page==="home"?"Akha Arabica Coffee":`${t(ttl[page])} · Akha Arabica Coffee`;
  const el=sec&&document.getElementById("s-"+sec);
  if(scroll){if(el)requestAnimationFrame(()=>el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}));else if(h!==current||!sec)window.scrollTo(0,0)}
  current=h;
}
addEventListener("hashchange",()=>{closeZoom();closeCart();closeMenu();closeDD();const a=document.activeElement;if(a&&a.closest&&a.closest(".dd"))a.blur();render(true)});

/* ---------- language & text size ---------- */
function applyLang(){
  document.documentElement.lang=lang==="zh"?"zh-Hans":lang;
  document.querySelectorAll("[data-t]").forEach(el=>el.textContent=t(el.dataset.t));
  renderNav();
  $("#ti-phone").href=telHref(CONFIG.MOBILE);$("#ti-phone span").textContent=CONFIG.MOBILE;
  $("#ti-mail").href="mailto:"+CONFIG.EMAIL;$("#ti-mail span").textContent=CONFIG.EMAIL;
  if($("#ti-fb"))$("#ti-fb").href=CONFIG.FACEBOOK;
  $("#totop").setAttribute("aria-label",t("backTop"));
  render(false);renderDrawer();fitNav();
}
function applyBig(){document.documentElement.classList.toggle("big",big);document.querySelectorAll("[data-size]").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.size==="1")===big))}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  if(!e.target.closest(".dd"))closeDD();
  const sz=e.target.closest("[data-size]"); if(sz){big=sz.dataset.size==="1";store.set("akha_big",big);applyBig();return}
  const lb=e.target.closest("[data-lang]"); if(lb){lang=lb.dataset.lang;store.set("akha_lang",lang);applyLang();return}
  const ln=e.target.closest('a[href^="#"]');
  if(ln&&ln.getAttribute("href")===location.hash){e.preventDefault();closeMenu();closeDD();closeCart();render(true);return}
  const el=e.target.closest("[data-act]"); if(!el)return;
  const a=el.dataset.act,id=el.dataset.id;
  if(a==="open-cart"){closeMenu();openCart()}
  else if(a==="close-cart"){closeCart()}
  else if(a==="menu"){openMenu()}
  else if(a==="menu-close"){closeMenu()}
  else if(a==="dd"){const li=el.parentElement,o=!li.classList.contains("open");closeDD(li);li.classList.toggle("open",o);el.setAttribute("aria-expanded",o)}
  else if(a==="top"){window.scrollTo({top:0,behavior:"smooth"})}
  else if(a==="hvtoggle"){const v=$("#hv");if(v){if(v.paused){v.play().catch(()=>{});setVidBtn(false)}else{v.pause();setVidBtn(true)}}}
  else if(a==="pimg"){if(pick[id])pick[id].img=el.dataset.v;const m=$("#pmain img");if(m)m.src=el.dataset.v;document.querySelectorAll(".thumbs button").forEach(b=>b.setAttribute("aria-pressed",b===el))}
  else if(a==="quick"){const p=prod(id);addToCart(id,pricedSizes(p)[0],p.fixGrind||(p.grind?CONFIG.GRINDS[0]:null),1,defRoast(p),p.type==="coffee"?p.blend||"":null)}
  else if(a==="add"||a==="buynow"){const s=pick[id];if(addToCart(id,s.size,s.grind,s.qty,s.roast,s.blend)&&a==="buynow")location.hash="checkout"}
  else if(a==="roast"){pick[id].roast=+el.dataset.v;pick[id].img=null;render(false)}
  else if(a==="size"){pick[id].size=el.dataset.v;pick[id].img=null;render(false)}
  else if(a==="grind"){pick[id].grind=el.dataset.v;pick[id].img=null;render(false)}
  else if(a==="blend"){pick[id].blend=el.dataset.v;render(false)}
  else if(a==="pqty"){pick[id].qty=Math.max(1,pick[id].qty+ +el.dataset.d);render(false)}
  else if(a==="filter"){filter=el.dataset.v;render(false)}
  else if(a==="cqty"){const l=cart[el.dataset.i];l.qty+=+el.dataset.d;if(l.qty<1)cart.splice(el.dataset.i,1);save()}
  else if(a==="rm"){cart.splice(el.dataset.i,1);save()}
  else if(a==="copytxt"){copyText(el.dataset.v)}
  else if(a==="slipsend"){sendSlip()}
  else if(a==="zoom"){const im=el.querySelector("img");if(im)openZoom(im.src,im.alt)}
  else if(a==="zoom-close"){closeZoom()}
});
document.addEventListener("change",e=>{
  const el=e.target;
  if(el.dataset.act==="sort"){sortBy=el.value;render(false)}
  else if(el.id==="slip-file"&&el.files&&el.files[0]){
    readSlip(el.files[0]).then(d=>{slipData=d;slipErr="";render(false)}).catch(()=>{slipData=null;slipErr=t("slipBad");render(false)})}
  else if(el.dataset.act==="method"){$("#addr-block").hidden=isPickup();$("#co-sum").innerHTML=sumHTML(totals(isPickup()))}
});
document.addEventListener("input",e=>{if(e.target.id==="b-days"||e.target.id==="b-people")updateEstimate()});
document.addEventListener("submit",e=>{
  if(e.target.id==="co-form"){e.preventDefault();placeOrder()}
  else if(e.target.id==="camp-form"){e.preventDefault();submitCamp()}
  else if(e.target.id==="enq-form"){e.preventDefault();submitEnq()}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeZoom();closeCart();closeMenu();closeDD()}});
let tt;function toast(m){const el=$("#toast");el.textContent=m;el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>el.hidden=true,1800)}
addEventListener("scroll",()=>{$("#totop").hidden=scrollY<700},{passive:true});
addEventListener("resize",()=>{clearTimeout(fitNav.t);fitNav.t=setTimeout(fitNav,120)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitNav);

/* ---------- start ---------- */
fillSlots(document);applyBig();save();applyLang();render(true);
