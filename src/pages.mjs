import { icon } from './icons.mjs';

// Admission prices in Qatari riyals.
const ticketPrices = { adults: 15, children: 10 };

export function renderPage(lang, booking, paymentUrl) {
  const ar = lang === 'ar';
  const t = (arabic, english) => ar ? arabic : english;
  const home = ar ? '/' : '/en/';
  const book = home + 'booking/';
  const other = (ar ? '/en/' : '/') + (booking ? 'booking/' : '');
  const name = t('منتزه الخور وحديقة الحيوانات', 'Al Khor Park & Zoo');
  const reserve = t('احجز دخولك', 'Book tickets');
  const ticket = '<a class="btn apricot" href="' + book + '">' + icon('ticket') + reserve + '</a>';
  const brand = '<a class="brand" href="' + home + '"><img src="/assets/logo.svg" width="51" height="51" alt=""><span><strong>' + t('منتزه الخور','Al Khor Park') + '</strong><small>' + t('وحديقة الحيوانات','& Zoo · Qatar') + '</small></span></a>';
  const nav = [
    ['',t('الرئيسية','Home')], ['#wildlife',t('الحيوانات','Wildlife')],
    ['#activities',t('المرافق والأنشطة','Facilities')], ['#visit',t('معلومات الزيارة','Plan your visit')]
  ].map(([hash,label]) => '<a href="' + home + hash + '"' + (!booking && !hash ? ' aria-current="page"' : '') + '>' + label + '</a>').join('');
  const switcher = '<a class="language" data-language href="' + other + '" lang="' + t('en','ar') + '">' + icon('globe') + t('English','العربية') + '</a>';
  const header = `<header><div class="wrap bar">${brand}<nav class="desktop" aria-label="${t('التنقل الرئيسي','Main navigation')}">${nav}</nav><div class="actions">${switcher}${booking ? '' : ticket}<button class="mobile-menu" aria-controls="mobile-nav" aria-expanded="false" aria-label="${t('قائمة التنقل','Navigation menu')}">${icon('menu')}</button></div></div><nav id="mobile-nav" hidden>${nav}</nav></header>`;
  const footer = `<footer><div class="wrap">${brand}<span>${icon('pin')}${t('الخور، دولة قطر','Al Khor, Qatar')}</span>${switcher}</div></footer>`;
  const label = (symbol,text) => '<span class="kicker">' + icon(symbol) + text + '</span>';
  const stats = [
    ['paw','315',t('حيواناً','animals')], ['bird','49',t('نوعاً من الحيوانات','animal species')],
    ['trees','42',t('نوعاً من النباتات','plant species')], ['map','240,000',t('متر مربع','square metres')]
  ].map(([symbol,val,title])=>`<div class="stat"><i>${icon(symbol)}</i><div><b dir="ltr">${val}</b><span>${title}</span></div></div>`).join('');
  const wildlife = [
    ['animal-2',t('الزرافة','Giraffe'),t('الثدييات','Mammal')],
    ['animal-1',t('الحمار الوحشي','Zebra'),t('الثدييات','Mammal')],
    ['animal-3',t('الأيائل','Deer'),t('الثدييات','Mammal')]
  ].map(([img,title,group])=>`<figure class="animal"><img loading="lazy" src="/assets/${img}.jpg" alt="${title}"><figcaption><small>${group}</small><strong>${title}</strong></figcaption></figure>`).join('');
  const amenityData = [
    ['slide',t('مناطق اللعب','Play areas'),t('منطقتان للأطفال والمراهقين بأرضيات مطاطية مريحة.','Two spacious play areas with cushioned rubber flooring for children and teenagers.')],
    ['lake',t('البحيرة والشلالات','Lake & waterfalls'),t('استرح بجوار البحيرة الاصطناعية واستمتع بمشهد الشلالات والنوافير.','Relax by the artificial lake and watch the waterfalls and fountains.')],
    ['golf',t('الغولف الصغير','Mini golf'),t('جرّب ملعب الغولف الصغير، مع إمكانية استئجار الكرات والمضارب.','Play a round of mini golf. Balls and clubs are available to rent.')],
    ['museum',t('المتحف','Museum'),t('اكتشف القطع الأثرية في متحف مكيّف يمتد على مساحة 1,200 متر مربع.','Explore archaeological artefacts in a 1,200-square-metre air-conditioned museum.')],
    ['theatre',t('المسرح المكشوف','Open-air theatre'),t('يمتد على مساحة 160 متراً مربعاً ويتسع لـ400 شخص. ويستضيف المنتزه أحياناً تجمعات ثقافية.','The 160-square-metre theatre seats up to 400 people. The park occasionally hosts cultural gatherings.')],
    ['food',t('المطعم وأكشاك الطعام','Restaurant & food kiosks'),t('تناول وجبة في المطعم العائلي أو تذوّق أطباقاً محلية من الأكشاك.','Stop at the family restaurant for a snack or try local dishes from the food kiosks.')],
    ['mosque',t('مسجد المنتزه','Park mosque'),t('يتسع مسجد المنتزه لـ360 مصلياً.','The park mosque accommodates 360 worshippers.')]
  ];
  const amenities = amenityData.map(([symbol,title,desc])=>`<details><summary>${icon(symbol)}<b>${title}</b>${icon('plus')}</summary><p>${desc}</p></details>`).join('');
  const tuesday = t('يوم الثلاثاء مخصص للنساء والأطفال فقط.','Tuesdays are reserved for women and children only.');
  const main = `<main id="main"><section class="hero">
    <div class="hero-photo"><img src="/assets/hero.jpg" alt="${t('القبة الزجاجية وسط أشجار منتزه الخور','The glass dome surrounded by trees at Al Khor Park')}" fetchpriority="high"><span class="caption">${icon('camera')}${t('القبة الزجاجية، منتزه الخور','Glass dome, Al Khor Park')}</span></div>
    <img class="branch b1" src="/assets/branch.svg" alt=""><img class="branch b2" src="/assets/branch.svg" alt="">
    <div class="wrap hero-inner"><div class="hero-copy"><span class="location">${icon('pin')}${t('الخور، قطر','Al Khor, Qatar')}</span><h1>${t('منتزه الخور','Al Khor Park')}<span>${t('وحديقة الحيوانات','& Zoo')}</span></h1>
    <p>${t('اقترب من عالم الحياة البرية، واقضِ يوماً بين الأشجار والبحيرات مع العائلة.','Get closer to wildlife and spend a day with the family among leafy gardens and lakes.')}</p><div class="hero-buttons">${ticket}<a class="btn ghost" href="#wildlife">${icon('leaf')}${t('استكشف المنتزه','Explore the park')}</a></div></div></div>
  </section><div class="stats"><div class="wrap stats-inner">${stats}</div></div>
  <section class="wrap wildlife section" id="wildlife">${label('paw',t('الحياة البرية','Wildlife'))}<h2>${t('تعرّف على حيوانات المنتزه','Meet the animals')}</h2>
  <p class="intro">${t('شاهد الزرافات والرئيسيات والسنوريات والباندا عن قرب، من مسافة تصل إلى 1.5 متر في مناطق المشاهدة.','See giraffes, primates, big cats and pandas, with viewing areas that bring you as close as 1.5 metres.')}</p><div class="animals">${wildlife}</div></section>
  <section class="facilities section" id="activities"><div class="wrap split"><div class="park-photo"><img src="/assets/park.jpg" alt="${t('ممشى تحيط به الأشجار والزهور في الحديقة','A park walkway lined with trees and flowers')}" loading="lazy"></div><div>${label('leaf',t('داخل المنتزه','Inside the park'))}<h2>${t('المرافق والأنشطة','Facilities & activities')}</h2><p class="intro">${t('من اللعب في الهواء الطلق إلى التنزّه بين الأشجار والشجيرات، اختر ما يناسب يومك.','From outdoor play to a stroll among the trees and shrubs, find your own way to spend the day.')}</p><div class="amenities">${amenities}</div></div></div></section>
  <section class="wrap section" id="visit">${label('map',t('دليل الزائر','Visitor guide'))}<h2>${t('خطّط لزيارتك','Plan your visit')}</h2><div class="visit-grid">
  <article>${icon('clock')}<h3>${t('ساعات الزيارة','Opening hours')}</h3><p>${t('المنتزه مفتوح يومياً من 8 صباحاً حتى 10 مساءً. وتستقبل حديقة الحيوانات زوارها من 8 صباحاً حتى 6 مساءً.','The park opens daily from 8 am to 10 pm. The zoo welcomes visitors from 8 am to 6 pm.')}</p><p class="tuesday">${tuesday}</p></article>
  <article>${icon('pin')}<h3>${t('الوصول إلى المنتزه','Getting here')}</h3><p>${t('على شارع الشمال باتجاه مدينة الخور، على بُعد 50 كم من الدوحة. تستغرق الرحلة نحو 40 دقيقة بالسيارة من الدوحة و10 دقائق من مدينة الخور بسيارة خاصة أو أجرة.','Follow Al Shamal Road towards Al Khor, 50 km from Doha. Allow about 40 minutes by car from Doha or 10 minutes by car or taxi from Al Khor city.')}</p></article>
  <article>${icon('car')}<h3>${t('المواقف والمواصلات','Parking & transport')}</h3><p>${t('يتسع موقف الزوار لـ700 سيارة، وتوجد محطات حافلات قريبة من المنتزه.','Visitor parking accommodates 700 cars. Bus stops are also available near the park.')}</p></article></div>
  <div class="booking-banner"><div>${icon('ticket')}<h3>${t('دخول المنتزه','Park admission tickets')}</h3></div>${ticket}</div></section></main>`;

  const currency = t('ريال قطري', 'QAR');
  const counter = (key, title, start, price) => `<div class="counter-row">
    <div><label for="${key}">${title}</label><small class="unit-price">${price.toLocaleString(lang)} ${currency}</small></div>
    <div class="stepper" dir="ltr">
      <button type="button" data-step="-1" data-for="${key}" aria-label="${t('تقليل عدد','Remove one ticket for')} ${title}">−</button>
      <input id="${key}" name="${key}" type="number" min="0" value="${start}" data-price="${price}" readonly>
      <button type="button" data-step="1" data-for="${key}" aria-label="${t('زيادة عدد','Add one ticket for')} ${title}">+</button>
    </div></div>`;
  const formPage = `<main id="main" class="wrap book-page">${label('ticket',t('دخول المنتزه','Admission tickets'))}<h1>${t('احجز زيارتك','Book your visit')}</h1><div class="book-layout">
  <form name="park-booking" method="POST" data-netlify="true" netlify-honeypot="bot-field" data-payment="${paymentUrl}">
    <input type="hidden" name="form-name" value="park-booking"><input type="hidden" name="reference"><label hidden>Leave empty<input name="bot-field" tabindex="-1" autocomplete="off"></label>
    <fieldset><legend>${icon('user')}${t('بيانات الزائر','Visitor details')}</legend>
    <label class="field">${t('الاسم كما يظهر في بطاقة التعريف الشخصية','Full name as shown on your ID')}<input name="full-name" autocomplete="name" required maxlength="160" dir="auto"></label>
    <div class="two"><label class="field">${t('البريد الإلكتروني','Email address')}<input name="email" type="email" autocomplete="email" dir="ltr" required maxlength="254"></label>
    <label class="field">${t('رقم الجوال','Mobile number')}<input name="phone" type="tel" autocomplete="tel" dir="ltr" required maxlength="32" placeholder="+974 1234 5678"></label></div></fieldset>
    <fieldset><legend>${icon('calendar')}${t('موعد الزيارة','Visit date')}</legend><label class="field">${t('اختر تاريخ الزيارة','Choose a date')}<input type="date" name="visit-date" required></label><p class="date-hint" aria-live="polite" id="day"></p><p class="tuesday" id="tuesday" hidden>${tuesday}</p></fieldset>
    <fieldset><legend>${icon('ticket')}${t('عدد الزوار','Ticket quantities')}</legend>
      ${counter('adults', t('الكبار', 'Adults'), 1, ticketPrices.adults)}
      ${counter('children', t('الصغار دون سن 10 سنوات', 'Children under 10'), 0, ticketPrices.children)}
      <div class="ticket-summary">
        <p class="total">${t('إجمالي عدد الزوار','Total tickets')} <b id="total" aria-live="polite">1</b></p>
        <p class="total amount-total">${t('المبلغ الكلي','Total amount')} <strong aria-live="polite" aria-atomic="true"><bdi id="amount">${ticketPrices.adults.toLocaleString(lang)}</bdi> ${currency}</strong></p>
      </div>
    </fieldset>
    <p class="payment-note" id="payment-note">${paymentUrl ? t('سنرسل طلب الزيارة ثم ننقلك إلى صفحة الدفع.','We will send your visit request and take you to checkout.') : t('سيتاح الدفع والحجز عند تفعيل رابط الدفع.','Payment and reservations will open when checkout is available.')}</p>
    <button type="submit" class="btn apricot pay" disabled>${icon('card')}${t('المتابعة إلى الدفع','Continue to payment')}</button><p id="form-status" role="status"></p>
  </form><aside class="book-aside"><img src="/assets/hero.jpg" alt=""><div><h2>${name}</h2><p>${icon('pin')}${t('الخور، قطر','Al Khor, Qatar')}</p><hr><h3>${t('ساعات الزيارة','Opening hours')}</h3><p>${t('المنتزه • 8 صباحاً – 10 مساءً','Park • 8 am – 10 pm')}</p><p>${t('حديقة الحيوانات • 8 صباحاً – 6 مساءً','Zoo • 8 am – 6 pm')}</p><hr><p>${tuesday}</p></div></aside></div></main>`;
  const title = booking ? t('حجز الدخول | ','Book tickets | ') + name : name;
  return `<!doctype html><html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PQL878B9"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${t('اكتشف منتزه الخور وحديقة الحيوانات في قطر، وخطّط لزيارتك واحجز دخولك.','Explore Al Khor Park & Zoo in Qatar, plan your visit and book admission tickets.')}"><meta name="theme-color" content="#234934"><link rel="icon" href="/assets/logo.svg"><link rel="stylesheet" href="/styles.css"><script defer src="/app.js"></script></head><body><a href="#main" class="skip">${t('انتقل إلى المحتوى','Skip to content')}</a>${header}${booking ? formPage : main}${footer}</body></html>`;
}
