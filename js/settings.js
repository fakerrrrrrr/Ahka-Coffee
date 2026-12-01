/* =========================================================================
   AKHA COFFEE — SETTINGS
   This is the file you edit: contact details, payment, photos, products,
   prices, outlets and Akha Camp. Everything marked "" or null is still
   waiting for details from the owner.
   ========================================================================= */
const CONFIG = {
  /* --- payment & orders --- */
  PROMPTPAY_ID: "0895612786",          // PromptPay number (from the owner's Krungthai QR)
  PROMPTPAY_NAME: "น.ส.อำพร จูเปาะ",   // account name shown under the QR so customers can check it
  PROMPTPAY_BANK: "Krungthai",
  ORDER_ENDPOINT: "https://script.google.com/macros/s/AKfycby6G3fKL5KpsJ6ZWru7iQa9z-u6ueGDRWuOfTpjPnXOoSj8WDJCmTTlGddBuzdcAoNS_w/exec",      // Google Apps Script web-app URL: orders, camp bookings and wholesale enquiries go to the emails
  SLIP_EMAIL: "sale@akhacoffee.co.th",  // customers email their payment slip here
  LINE_OA: "",             // LINE Official Account, e.g. "@akhacoffee" (being set up)
  SHIP_FEE: 100,           // ฿ shipping per order under 5 kg (null = confirmed after ordering)
  FREE_SHIP_OVER: null,    // ฿ free-shipping threshold (null = none)
  FREE_SHIP_KG: 5,         // free shipping from this weight (kg); delivery in Thailand only
  BANK: {                  // bank transfer, shown as a second way to pay
    name: {en:"Kasikorn Bank", th:"ธนาคารกสิกรไทย", zh:"开泰银行", pl:"Kasikorn Bank"},
    holder: "AKHA COFFEE CO.,LTD",
    number: "407-1-02334-1",
    swift: ""              // domestic only (Thailand) – no international transfers
  },
  PICKUP: true,            // customers can pick up at the mountain café

  /* --- contact (from the old akhacoffee.com — confirm with the owner) --- */
  MOBILE: "+66 89 561 2786",
  TEL_FAX: "+66 53 163 307",
  EMAIL: "infoakhacoffee@gmail.com",   // questions, tent bookings, wholesale
  EMAIL_2: "",                    // second / backup email
  SALES_EMAIL: "sale@akhacoffee.co.th",   // orders, payment slips, wholesale
  FACEBOOK: "https://www.facebook.com/akhacoffee.info",
  DOMAINS: ["akhacoffee.co.th","akhacoffee.com"],

  /* --- places --- */
  CAFE_ADDRESS: "",        // mountain café + Akha Camp address (owner will send)
  CAFE_HOURS: "8:00–17:00",
  CAFE_EMBED: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3755.218479645193!2d99.53804941061267!3d19.74587008152503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30d73f157363f5ad%3A0xcb27aa0b870be0e8!2sAkha%20Coffee%20camp!5e0!3m2!1sen!2sth!4v1795853028934!5m2!1sen!2sth",
  CAFE_MAP: "https://maps.app.goo.gl/6WG91toZyS4xConB6",  // Akha Camp on Google Maps
  OFFICE_NAME: "Akha Arabica Coffee",
  OFFICE_ADDRESS: "Ban Mai Jarean 197 M.14 T. Padad, Mae Suai, Chiang Rai 57180",
  POSTAL: "P.O. Box 18, Mae Suai, Chiang Rai 57180",

  /* --- Akha Camp --- */
  CAMP_PRICE: 200,         // ฿ per person per night (one person per tent)
  CAMP_MAX_PEOPLE: 20,     // largest group the booking form allows

  /* --- shop --- */
  GRINDS: ["whole","ground","dripgrind"],  // bean type choices offered on coffee
  BLENDS: ["","gold","lm"],
  /* The 6 real 250 g bags, by roast + bean type:
     white tall = medium whole · black tall = dark whole · kraft tall = medium ground · red tall = dark ground
     white short = medium ground for drip · black short = dark ground for drip */
  BAGS_250: {
    "3|whole":     {image:"images/bag-med-whole.jpg",        back:"images/bag-med-whole-back.jpg"},
    "5|whole":     {image:"images/bag-dark-whole.jpg",       back:"images/bag-dark-whole-back.jpg"},
    "3|ground":    {image:"images/bag-med-ground.jpg",       back:"images/bag-med-ground-back.jpg"},
    "5|ground":    {image:"images/bag-dark-ground.jpg",      back:"images/bag-dark-ground-back.jpg"},
    "3|dripgrind": {image:"images/bag-med-ground-drip.jpg",  back:"images/bag-med-ground-drip-back.jpg"},
    "5|dripgrind": {image:"images/bag-dark-ground-drip.jpg", back:"images/bag-dark-ground-drip-back.jpg"}
  }     // blend choices on the red label: none, Gold, Light/Medium
};

/* Family story — the owner's family was involved in the Royal project.
   Fill this in when he sends the details; the section stays hidden while empty. */
const FAMILY_STORY = {en:"", th:"", zh:"", pl:""};

/* Photos: file name or URL for each spot. Empty = labelled placeholder. */
const IMAGES = {
  logo: "images/logo.png",
  heroVideo: "hero.mp4",        // home header video (MP4, muted loop)
  heroPoster: "images/hero-poster.jpg",// still frame shown while the video loads
  cafeDeck: "images/hero.jpg",         // mountain café deck
  cafeFront: "images/cafe.jpg",        // mountain café front
  tent: "images/camp-tents2.jpg",      // Akha Camp: tents on the lawn at golden hour (main camp photo)
  sunrise: "images/sunrise.jpg",       // sunrise over the sea of mist
  cafeNight: "images/cafe-night.jpg",  // the café at night, lit sign
  campDeck: "images/camp-deck.jpg",    // viewing deck above the valley, tents behind
  campHouse: "images/camp-house.jpg",  // café building and the tent lawn
  campSign: "images/camp-sign.jpg",    // Akha Arabica Coffee CAMP sign
  shelf1: "images/shelf-1.jpg",        // Akha Arabica Coffee bags on a supermarket shelf
  shelf2: "images/shelf-2.jpg",        // Akha Arabica Coffee bags on a supermarket shelf
  plantation: "images/plantation.jpg", // cherries with misty mountains
  harvest: "images/harvest.jpg",       // cherries on the branch
  step1: "images/cherries-hand.jpg",   // ripe cherries in hand (picking)
  step2: "images/step2.jpg",           // washing with clean water
  step3: "images/step3.jpg",           // sun drying
  step4: "images/step4.jpg",           // the roaster
  cocoa1: "images/cocoa-open.jpg",     // cacao pods, one opened
  cocoaPile: "images/cocoa-pile.jpg",  // harvested cacao pods
  cocoaNibs: "images/cocoa-nibs.jpg",  // cocoa nibs from the winnower
  cocoa2: "images/cocoa2.jpg",         // cocoa beans drying
  cocoaLabel: "images/cocoa-label.jpg",// cocoa powder pack
  cocoaMix: "videos/cocoa-mixing.mp4",  // video: roasted cacao beans being mixed
  cocoaMixPoster: "images/cocoa-mixing-poster.jpg",
  cocoaTree: "images/cocoa-tree.jpg",  // cacao tree with red pods growing on the trunk
  cocoaBeans: "images/cocoa-beans.jpg",// dried cacao beans in the sack
  bags: "images/gallery3.jpg",         // coffee bags on display
  packed: "images/plant.jpg",          // a box of packed bags
  headdress: "images/gallery1.jpg",    // Akha headdress at the counter
  drinks: "images/gallery2.jpg",       // iced drinks, mountain view
  farmer: "images/gallery4.jpg",       // among the coffee cherries
  yellow: "images/gallery5.jpg",       // yellow cherries
  green: "images/gallery6.jpg",        // green cherries
  posterBag: "images/poster-bag.jpg",  // Akha Arabica Coffee bag in the mountains (designed poster)
  bagsCafe: "images/bags-cafe.jpg",    // kraft bags lined up in the café
  bagsRow: "images/bags-row.jpg",      // kraft bags with red Premium Extra labels
  franchise: "images/franchise-cafe.jpg", // Akha Arabica Coffee franchise café in a mall
  cherryBean: "images/cherry-to-bean.jpg", // red cherries → dried cherries → green beans
  hist1: "images/history-royal-visit-1.jpg", // 1969 Royal visit to the Akha hill tribe (from Peter)
  hist2: "images/history-royal-visit-2.jpg",
  hist3: "images/history-royal-visit-3.jpg",
  cupTable: "images/cupping-table.jpg", // cupping bowls + Akha cups (bean quality)
  cupReport: "images/cupping-report.jpg", // Tastify cupping report, 83.0 points
  greenBeans: "images/green-beans.jpg",// green beans in hand at the roaster
  dryingBeans: "images/drying-beans.jpg",// coffee drying in the parchment
  moisture: "images/parchment.jpg",    // moisture meter on dried parchment coffee
  espresso: "images/espresso.jpg",     // espresso shot
  topsDisplay: "images/tops-display.jpg", // our bags on the bamboo display in Tops
  topsFront: "images/tops-front.jpg",  // Tops Food Hall entrance
  cafeSunset: "images/cafe-sunset.jpg",  // café front at sunset (contact page header)
  topsFoodHall: "images/tops-foodhall.jpg", // Tops Food Hall
  metaMall: "images/meta-mall.jpg",    // Meta Mall with Rimping Supermarket, Chiang Mai
  jjBooth: "images/jj-booth.jpg",      // our booth at centralwOrld, staff with a customer
  jjSign: "images/jj-sign.jpg",        // booth sign: Akha Coffee community enterprise group
  jjWood: "images/jj-wood.jpg",        // Jing Jai Farmers' Market wooden booth, brewing coffee
  jjBamboo: "images/jj-bamboo.jpg",    // Jing Jai bamboo booth with our bags
  jjBamboo2: "images/jj-bamboo2.jpg",  // Jing Jai bamboo booth, team behind the counter
  tasting1: "images/tops-booth.jpg",   // tasting booth in Tops: team with espresso machine
  tasting2: "images/tasting2.jpg"      // tasting booth in Tops: team in Akha Coffee aprons
};

/* Products — one block per product.
   type:  "coffee" | "drip" | "cocoa"
   roast: 1–2 light, 3 medium, 4–5 dark (null = no roast meter)
   grind: true = customer chooses whole bean or ground
   sizes: "size": price in baht (null = "price on request", cannot be ordered online). {} = sizes not decided yet.
   back:  optional photo of the back of the pack (shown as a second picture on the product page)
   bySize: optional different photos for one size, e.g. {"500 g":{image:"...", back:"..."}}
   roasts: optional roast choice for the customer, e.g. [3,5] = medium or dark
   blend:  "gold" | "lm" (ticks the Blend row on the red Premium Extra label)
   grams:  weight per size when the size name is not a weight (used for free shipping from 5 kg)
   Text: {en, th, zh, pl}. Photos are stand-ins until product photos arrive. */
const PRODUCTS = [
  {id:"medium-roast", type:"coffee", roast:3, fixGrind:"whole", image:"images/bag-med-whole.jpg", back:"images/bag-med-whole-back.jpg", bySize:{"500 g":{image:"images/bag500-med.jpg", back:"images/bag500-med-back.jpg"}}, tag:{"en": "Whole Bean", "th": "เมล็ด", "zh": "咖啡豆", "pl": "ziarnista"},
   name:{"en": "Medium Roast · Whole Bean", "th": "กาแฟคั่วกลาง (เมล็ด)", "zh": "中度烘焙咖啡 · 咖啡豆", "pl": "Średnio palona · ziarnista"},
   notes:{"en": "100% Arabica · Mae Suai, Chiang Rai", "th": "อาราบิก้า 100% · แม่สรวย เชียงราย", "zh": "100%阿拉比卡 · 清莱湄绥", "pl": "100% arabika · Mae Suai, Chiang Rai"},
   about:{"en": "100% Arabica from the mountains of Mae Suai, Chiang Rai, roasted medium, whole bean. Rich in aromatic oils, with aromas of flower and smooth overtones of dark caramel.", "th": "อาราบิก้า 100% จากเทือกเขาแม่สรวย เชียงราย คั่วระดับกลาง เมล็ดคั่ว ไม่บด หอมกลิ่นดอกไม้ และรสนุ่มของคาราเมลเข้ม", "zh": "100%阿拉比卡，产自清莱湄绥山区，中度烘焙，整豆。富含芳香油脂，带有花香和柔和的深焦糖余韵。", "pl": "100% arabika z gór Mae Suai w Chiang Rai, palona średnio, w ziarnach. Bogata w aromatyczne olejki, z nutą kwiatów i łagodnym posmakiem ciemnego karmelu."},
   sizes:{"250 g":209, "500 g":420}},
  {id:"dark-roast", type:"coffee", roast:5, fixGrind:"whole", image:"images/bag-dark-whole.jpg", back:"images/bag-dark-whole-back.jpg", bySize:{"500 g":{image:"images/bag500-dark.jpg", back:"images/bag500-dark-back.jpg"}}, tag:{"en": "Whole Bean", "th": "เมล็ด", "zh": "咖啡豆", "pl": "ziarnista"},
   name:{"en": "Dark Roast · Whole Bean", "th": "กาแฟคั่วเข้ม (เมล็ด)", "zh": "深度烘焙咖啡 · 咖啡豆", "pl": "Mocno palona · ziarnista"},
   notes:{"en": "100% Arabica · Mae Suai, Chiang Rai", "th": "อาราบิก้า 100% · แม่สรวย เชียงราย", "zh": "100%阿拉比卡 · 清莱湄绥", "pl": "100% arabika · Mae Suai, Chiang Rai"},
   about:{"en": "100% Arabica from the mountains of Mae Suai, Chiang Rai, roasted dark, whole bean. Rich in aromatic oils, with aromas of flower and smooth overtones of dark caramel.", "th": "อาราบิก้า 100% จากเทือกเขาแม่สรวย เชียงราย คั่วระดับเข้ม เมล็ดคั่ว ไม่บด หอมกลิ่นดอกไม้ และรสนุ่มของคาราเมลเข้ม", "zh": "100%阿拉比卡，产自清莱湄绥山区，深度烘焙，整豆。富含芳香油脂，带有花香和柔和的深焦糖余韵。", "pl": "100% arabika z gór Mae Suai w Chiang Rai, palona mocno, w ziarnach. Bogata w aromatyczne olejki, z nutą kwiatów i łagodnym posmakiem ciemnego karmelu."},
   sizes:{"250 g":209, "500 g":420}},
  {id:"medium-ground", type:"coffee", roast:3, fixGrind:"ground", image:"images/bag-med-ground.jpg", back:"images/bag-med-ground-back.jpg", bySize:{"500 g":{image:"images/bag500-med.jpg", back:"images/bag500-med-back.jpg"}}, tag:{"en": "Ground", "th": "บด", "zh": "咖啡粉", "pl": "mielona"},
   name:{"en": "Medium Roast · Ground", "th": "กาแฟคั่วกลาง (บด)", "zh": "中度烘焙咖啡 · 咖啡粉", "pl": "Średnio palona · mielona"},
   notes:{"en": "100% Arabica · Mae Suai, Chiang Rai", "th": "อาราบิก้า 100% · แม่สรวย เชียงราย", "zh": "100%阿拉比卡 · 清莱湄绥", "pl": "100% arabika · Mae Suai, Chiang Rai"},
   about:{"en": "100% Arabica from the mountains of Mae Suai, Chiang Rai, roasted medium, ground. Rich in aromatic oils, with aromas of flower and smooth overtones of dark caramel.", "th": "อาราบิก้า 100% จากเทือกเขาแม่สรวย เชียงราย คั่วระดับกลาง บดแล้ว พร้อมชง หอมกลิ่นดอกไม้ และรสนุ่มของคาราเมลเข้ม", "zh": "100%阿拉比卡，产自清莱湄绥山区，中度烘焙，研磨咖啡粉。富含芳香油脂，带有花香和柔和的深焦糖余韵。", "pl": "100% arabika z gór Mae Suai w Chiang Rai, palona średnio, mielona. Bogata w aromatyczne olejki, z nutą kwiatów i łagodnym posmakiem ciemnego karmelu."},
   sizes:{"250 g":209, "500 g":420}},
  {id:"dark-ground", type:"coffee", roast:5, fixGrind:"ground", image:"images/bag-dark-ground.jpg", back:"images/bag-dark-ground-back.jpg", bySize:{"500 g":{image:"images/bag500-dark.jpg", back:"images/bag500-dark-back.jpg"}}, tag:{"en": "Ground", "th": "บด", "zh": "咖啡粉", "pl": "mielona"},
   name:{"en": "Dark Roast · Ground", "th": "กาแฟคั่วเข้ม (บด)", "zh": "深度烘焙咖啡 · 咖啡粉", "pl": "Mocno palona · mielona"},
   notes:{"en": "100% Arabica · Mae Suai, Chiang Rai", "th": "อาราบิก้า 100% · แม่สรวย เชียงราย", "zh": "100%阿拉比卡 · 清莱湄绥", "pl": "100% arabika · Mae Suai, Chiang Rai"},
   about:{"en": "100% Arabica from the mountains of Mae Suai, Chiang Rai, roasted dark, ground. Rich in aromatic oils, with aromas of flower and smooth overtones of dark caramel.", "th": "อาราบิก้า 100% จากเทือกเขาแม่สรวย เชียงราย คั่วระดับเข้ม บดแล้ว พร้อมชง หอมกลิ่นดอกไม้ และรสนุ่มของคาราเมลเข้ม", "zh": "100%阿拉比卡，产自清莱湄绥山区，深度烘焙，研磨咖啡粉。富含芳香油脂，带有花香和柔和的深焦糖余韵。", "pl": "100% arabika z gór Mae Suai w Chiang Rai, palona mocno, mielona. Bogata w aromatyczne olejki, z nutą kwiatów i łagodnym posmakiem ciemnego karmelu."},
   sizes:{"250 g":209, "500 g":420}},
  {id:"medium-drip-grind", type:"coffee", roast:3, fixGrind:"dripgrind", image:"images/bag-med-ground-drip.jpg", back:"images/bag-med-ground-drip-back.jpg", bySize:{"500 g":{image:"images/bag500-med.jpg", back:"images/bag500-med-back.jpg"}}, tag:{"en": "Ground for Drip", "th": "บดสำหรับดริป", "zh": "滴滤研磨", "pl": "mielona do przelewu"},
   name:{"en": "Medium Roast · Ground for Drip", "th": "กาแฟคั่วกลาง (บดสำหรับดริป)", "zh": "中度烘焙咖啡 · 滴滤研磨", "pl": "Średnio palona · mielona do przelewu"},
   notes:{"en": "100% Arabica · Mae Suai, Chiang Rai", "th": "อาราบิก้า 100% · แม่สรวย เชียงราย", "zh": "100%阿拉比卡 · 清莱湄绥", "pl": "100% arabika · Mae Suai, Chiang Rai"},
   about:{"en": "100% Arabica from the mountains of Mae Suai, Chiang Rai, roasted medium, ground for drip and filter. Rich in aromatic oils, with aromas of flower and smooth overtones of dark caramel.", "th": "อาราบิก้า 100% จากเทือกเขาแม่สรวย เชียงราย คั่วระดับกลาง บดสำหรับดริปและฟิลเตอร์ หอมกลิ่นดอกไม้ และรสนุ่มของคาราเมลเข้ม", "zh": "100%阿拉比卡，产自清莱湄绥山区，中度烘焙，适合滴滤和过滤冲泡的研磨。富含芳香油脂，带有花香和柔和的深焦糖余韵。", "pl": "100% arabika z gór Mae Suai w Chiang Rai, palona średnio, mielona do przelewu i filtra. Bogata w aromatyczne olejki, z nutą kwiatów i łagodnym posmakiem ciemnego karmelu."},
   sizes:{"250 g":209, "500 g":420}},
  {id:"dark-drip-grind", type:"coffee", roast:5, fixGrind:"dripgrind", image:"images/bag-dark-ground-drip.jpg", back:"images/bag-dark-ground-drip-back.jpg", bySize:{"500 g":{image:"images/bag500-dark.jpg", back:"images/bag500-dark-back.jpg"}}, tag:{"en": "Ground for Drip", "th": "บดสำหรับดริป", "zh": "滴滤研磨", "pl": "mielona do przelewu"},
   name:{"en": "Dark Roast · Ground for Drip", "th": "กาแฟคั่วเข้ม (บดสำหรับดริป)", "zh": "深度烘焙咖啡 · 滴滤研磨", "pl": "Mocno palona · mielona do przelewu"},
   notes:{"en": "100% Arabica · Mae Suai, Chiang Rai", "th": "อาราบิก้า 100% · แม่สรวย เชียงราย", "zh": "100%阿拉比卡 · 清莱湄绥", "pl": "100% arabika · Mae Suai, Chiang Rai"},
   about:{"en": "100% Arabica from the mountains of Mae Suai, Chiang Rai, roasted dark, ground for drip and filter. Rich in aromatic oils, with aromas of flower and smooth overtones of dark caramel.", "th": "อาราบิก้า 100% จากเทือกเขาแม่สรวย เชียงราย คั่วระดับเข้ม บดสำหรับดริปและฟิลเตอร์ หอมกลิ่นดอกไม้ และรสนุ่มของคาราเมลเข้ม", "zh": "100%阿拉比卡，产自清莱湄绥山区，深度烘焙，适合滴滤和过滤冲泡的研磨。富含芳香油脂，带有花香和柔和的深焦糖余韵。", "pl": "100% arabika z gór Mae Suai w Chiang Rai, palona mocno, mielona do przelewu i filtra. Bogata w aromatyczne olejki, z nutą kwiatów i łagodnym posmakiem ciemnego karmelu."},
   sizes:{"250 g":209, "500 g":420}},
  {id:"drip-coffee", type:"drip", roast:3, roasts:[3,5], grind:false, image:"images/drip-front.jpg", back:"images/drip-back.jpg", tag:{en:"Medium or dark",th:"คั่วกลางหรือคั่วเข้ม",zh:"中度或深度烘焙",pl:"Średnio lub mocno palona"},
   name:{en:"Drip Coffee", th:"กาแฟดริป", zh:"挂耳咖啡", pl:"Kawa drip"},
   notes:{en:"12 drip bags × 10 g · Medium or dark roast", th:"12 ซอง × 10 กรัม · คั่วกลางหรือคั่วเข้ม", zh:"12包 × 10克 · 中度或深度烘焙", pl:"12 saszetek × 10 g · średnio lub mocno palona"},
   about:{en:"Our coffee in single-cup drip bags, in medium or dark roast: just add hot water. Each pack has 12 bags of 10 g.", th:"กาแฟของเราในซองดริปสำหรับหนึ่งแก้ว มีทั้งคั่วกลางและคั่วเข้ม เพียงเติมน้ำร้อน หนึ่งแพ็กมี 12 ซอง ซองละ 10 กรัม", zh:"我们的咖啡，单杯挂耳包装，有中度和深度烘焙可选，只需加入热水。每包含12小包，每小包10克。", pl:"Nasza kawa w saszetkach drip na jedną filiżankę, średnio lub mocno palona – wystarczy zalać gorącą wodą. W opakowaniu jest 12 saszetek po 10 g."},
   sizes:{"12 × 10 g":350}, grams:{"12 × 10 g":120}},
  {id:"cocoa-powder", type:"cocoa", roast:null, grind:false, image:"images/cocoa-label.jpg",
   name:{en:"Cocoa Powder 100%", th:"โกโก้ผง 100%", zh:"100%可可粉", pl:"Kakao w proszku 100%"},
   notes:{en:"High cocoa butter · Organic", th:"ไขมันโกโก้สูง · ออร์แกนิก", zh:"高可可脂 · 有机", pl:"Wysoka zawartość masła kakaowego · Organiczne"},
   about:{en:"100% organic cocoa powder with a high cocoa butter content.", th:"โกโก้ผงออร์แกนิก 100% มีไขมันโกโก้สูง", zh:"100%有机可可粉，可可脂含量高。", pl:"100% organiczne kakao w proszku o wysokiej zawartości masła kakaowego."},
   sizes:{"200 g":null}}
];

/* Where to buy — one block per store.
   photo / photo2: keys from IMAGES above (photo2 = small inset picture). map: Google Maps link.
   Stores without a photo are shown as a short line. */
const gmaps=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
const OUTLETS = [
  {kind:"market", photo:"topsFoodHall", map:gmaps("Tops supermarket"),
   cities:[{en:"Bangkok",th:"กรุงเทพฯ",zh:"曼谷",pl:"Bangkok"},{en:"Chiang Mai",th:"เชียงใหม่",zh:"清迈",pl:"Chiang Mai"},
           {en:"Chiang Rai",th:"เชียงราย",zh:"清莱",pl:"Chiang Rai"},{en:"Phuket",th:"ภูเก็ต",zh:"普吉",pl:"Phuket"},
           {en:"Pattaya",th:"พัทยา",zh:"芭提雅",pl:"Pattaya"},{en:"Udon Thani",th:"อุดรธานี",zh:"乌隆他尼",pl:"Udon Thani"},
           {en:"Khon Kaen",th:"ขอนแก่น",zh:"孔敬",pl:"Khon Kaen"},{en:"Korat",th:"โคราช",zh:"呵叻",pl:"Korat"},
           {en:"Phitsanulok",th:"พิษณุโลก",zh:"彭世洛",pl:"Phitsanulok"},{en:"Nakhon Sawan",th:"นครสวรรค์",zh:"那空沙旺",pl:"Nakhon Sawan"},
           {en:"Kamphaeng Phet",th:"กำแพงเพชร",zh:"甘烹碧",pl:"Kamphaeng Phet"}],
   name:{en:"Tops", th:"ท็อปส์", zh:"Tops 超市", pl:"Tops"},
   place:{en:"Stores in 11 cities across Thailand", th:"มีจำหน่ายใน 11 เมืองทั่วประเทศไทย", zh:"遍布泰国 11 个城市", pl:"Sklepy w 11 miastach w całej Tajlandii"},},
  {kind:"market", photo:"metaMall", map:gmaps("Rimping Supermarket Chiang Mai"),
   name:{en:"Rimping Supermarket", th:"ริมปิง ซูเปอร์มาร์เก็ต", zh:"Rimping 超市", pl:"Supermarket Rimping"},
   place:{en:"Every branch in Chiang Mai, including Meta Mall", th:"ทุกสาขาในเชียงใหม่ รวมถึงเมต้า มอลล์", zh:"清迈所有分店，包括 Meta Mall 店", pl:"Wszystkie sklepy w Chiang Mai, także w Meta Mall"},},
  {kind:"mall", map:gmaps("Central Chiangmai Airport"),
   name:{en:"Airport Plaza", th:"แอร์พอร์ต พลาซ่า", zh:"Airport Plaza 商场", pl:"Airport Plaza"},
   place:{en:"Chiang Mai", th:"เชียงใหม่", zh:"清迈", pl:"Chiang Mai"}},
  {kind:"hotel", name:{en:"Six Senses Hotels & Resorts", th:"โรงแรมและรีสอร์ตในเครือ Six Senses", zh:"Six Senses 酒店及度假村", pl:"Hotele i resorty Six Senses"}},
  {kind:"hotel", name:{en:"Luxury hotels", th:"โรงแรมหรู", zh:"豪华酒店", pl:"Luksusowe hotele"}}
];

/* Exhibitions — upcoming OTOP fairs, mall festivals and markets.
   Add one line per event, e.g.
   {name:{en:"OTOP City",th:"โอทอป ซิตี้",zh:"OTOP City",pl:"OTOP City"}, place:"IMPACT Muang Thong Thani", dates:"1–8 Dec 2026", map:gmaps("IMPACT Muang Thong Thani")}
   Empty list = visitors are sent to Facebook for the next dates. */
const EVENTS = [];

/* Cocoa page videos — add one line per video when they arrive, e.g.
   {src:"videos/cocoa-1.mp4", cap:{en:"Opening the pods", th:"ผ่าผลโกโก้", zh:"剖开可可果", pl:"Otwieranie strąków"}}
   Empty list = the video section stays hidden. */
const COCOA_VIDEOS = [];
