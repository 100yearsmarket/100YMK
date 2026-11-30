const links = [
  ['Home', './index.html'], ['Brand', './brand.html'], ['Market Map', './map.html'],
  ['Baeknyeon Tavern', './tavern.html'], ['Baeknyeon Night', 'https://www.100night.com/', true],
];
const active = './' + page;
const logo = '<a class="logo" href="./index.html"><img src="../assets/logo.svg" alt="Baeknyeon Market home"></a>';
const social = [
  ['KakaoTalk Channel', 'https://pf.kakao.com/_xaxhFen', 'icon1.svg'],
  ['Instagram', 'https://www.instagram.com/100yearsmarket', 'icon2.svg'],
  ['YouTube', 'https://www.youtube.com/@백년시장', 'icon3.svg'],
].map(([label, href, icon]) => `<a href="${href}" target="_blank" rel="noopener"><img class="social-icon" src="${media(icon)}" alt="">${label}</a>`).join('');

const navigation = `<nav aria-label="Site navigation">${links.map(([label, href, newTab]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ''}${newTab ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`).join('')}</nav>`;
document.querySelector('#header').innerHTML = `<div class="header-inner">${logo}<div class="desktop-menu">${navigation}</div>${languageSwitcher}<button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded="false"><span aria-hidden="true"></span></button></div><dialog id="mobile-menu" aria-label="Site menu"><form method="dialog"><button type="submit" aria-label="Close menu" autofocus>×</button></form>${navigation}</dialog>`;
document.querySelector('#footer').innerHTML = `<div class="footer-inner">${logo}<div><div class="social">${social}</div><p>Follow our KakaoTalk channel and social media for market updates.</p></div></div><div class="copyright">© 2025 Baeknyeon Market. All rights reserved.</div>`;

const shops = [
  ['Produce', 'Pick up fresh fruit and vegetables.', 'https://naver.me/GrentAPU', 'mk1.jpg'],
  ['Meat', 'Bring home fresh cuts of meat for your next meal.', 'https://naver.me/5UTeCIib', 'mk2.jpg'],
  ['Seafood', 'Find fresh seafood from trusted market vendors.', 'https://naver.me/xJG1YNUN', 'mk3.jpg'],
  ['Groceries', 'Stock up on everyday groceries at great prices.', 'https://naver.me/52cGuPHl', 'mk4.jpg'],
  ['Household Goods', 'Find essentials for everyday life.', 'https://naver.me/xcAlwsbP', 'mk5.jpg'],
  ['Eateries', 'Sit down for a warm, hearty meal while you explore the market.', 'https://naver.me/FYqgZCmK', 'mk6.jpg'],
];

function home() {
  return `<section class="hero"><div><h1>Day or night, explore<br><strong>Baeknyeon Market</strong></h1><p>A favorite food spot in Suyu-dong, Gangbuk-gu, Seoul<br>where market traditions are part of everyday life.</p><div class="social">${social}</div></div>
  ${picture('introimg.png', 'Shoppers at the market')}</section>
  <div class="wave" aria-hidden="true"></div>
  <section class="history">${picture('백년시장 전경.jpg', 'A view of Baeknyeon Market', 'class="history-photo"')}<div class="history-inner"><h2><span>1970</span>Market traditions,<br>still going strong</h2><div><p>Baeknyeon Market has been part of daily life in Suyu-dong, Gangbuk-gu, since the 1970s. Locals come for fresh food, household essentials, and Korean street snacks, and stay for the friendly atmosphere. Selected for a cultural tourism initiative, the market has become a neighborhood destination with traditional character and modern conveniences.</p><dl><div class="history-detail"><dt>Opening Hours</dt><dd>Daily, 08:00–21:00</dd></div><div class="history-detail"><dt>Address</dt><dd>141 Suyu-dong, Gangbuk-gu, Seoul</dd></div><div class="history-detail"><dt>Visitor Information</dt><dd>Reservations, delivery, and takeout available / Wheelchair accessible / Parking available / Pets welcome / Free Wi-Fi</dd></div></dl></div></div></section>
  <section class="wrap shops"><h2>Shop Directory</h2><p>Choose a category below to find Baeknyeon Market vendors on NAVER Map.</p><div class="shop-grid">
  ${shops.map(([name, description, href, id]) => `<article><a aria-label="${name} on NAVER Map" href="${href}" target="_blank" rel="noopener">${picture(id, name, 'loading="lazy"')}</a><h3>${name}</h3><p>${description}</p></article>`).join('')}</div></section>
  <section class="visit"><p>Browse the stalls, grab a bite, and take home a good find.</p><h2>Come shop at <strong>Baeknyeon Market</strong>!</h2>${picture('market.png', 'Baeknyeon Market in Suyu-dong, Gangbuk-gu', 'loading="lazy"')}</section>`;
}

const characters = [
  ['수백이.png', 'Hello!<br>I’m Subaek, the market otter!', 'By day, Subaek is the familiar brown otter you’ll see roaming the market, following delicious smells and helping shoppers find their way. This gentle otter is the market’s guardian.'],
  ['수백이나이트.png', 'Ta-da!<br>Baeknyeon Night mode is on!', 'When the sun sets, Subaek switches into night market mode and lights up bright blue. That’s why Subaek is always blue on Baeknyeon Night posters. Brown by day, blue by night is Subaek’s signature look.'],
  ['당근이.png', 'Meet Dangeun<br>The Market’s Go-To Problem Solver', 'Whenever something needs doing at Baeknyeon Market, this young vendor is the first to show up. Always on the move and ready to help, Dangeun is known among the vendors as the engine of the market.'],
  ['무우.png', 'Meet Muu<br>A Quiet, Kindhearted Young Vendor', "Muu quietly takes the lead whenever the market needs a hand. This dependable young vendor is also known for slipping a little extra into shoppers’ bags with a simple “That’s on the house.”"],
];
function brand() {
  return `<section class="brand-intro spread"><div class="brand-mark"><img src="../assets/MI.svg" alt="Baeknyeon Market brand symbol"></div><div><h1>Brand Story</h1><p><strong>Meet the logo and mascots that tell the story of Baeknyeon Market.</strong></p><p>The Baeknyeon Market symbol brings together two ideas: a welcoming place for young vendors and a market built to carry its traditions forward for generations. Blue is the main color, reflecting the energy of a market renewing itself. Paired with stylized motifs inspired by the goods sold here, it captures the market’s ambition for its next chapter.</p><div class="brand-downloads"><a class="pill" target="_blank" rel="noopener" href="${media("백년시장 MI 매뉴얼.pdf")}">Download PDF</a> <a class="pill" download="Baeknyeon Market Brand PNG.zip" href="${media("백년시장 MI PNG.zip")}">Download PNG</a></div></div></section>
  <section class="spread mascot"><div class="mascot-intro"><h2>Our Mascots<br>Subaek and Friends</h2><p>Inspired by the otters that live in Uicheon Stream, Subaek is Baeknyeon Market’s mascot. Follow Subaek to discover the stories of the market and its neighborhood.</p><a class="pill" target="_blank" rel="noopener" href="${media("백년시장_마스코트.pdf")}">Download PDF</a></div>
  ${characters.map(([id, title, description]) => `<article><div><h3>${title}</h3><p>${description}</p></div>${picture(id, '', 'loading="lazy"')}</article>`).join('')}</section>
  <section class="wrap campaigns"><article><h2>Baeknyeon Night Market</h2><p>After dark, the stalls come alive at Baeknyeon Night Market.</p>${picture('백년나이트.png', 'Baeknyeon Night branding')}</article><article><h2>Baeknyeon Food 31</h2><p>Discover new dishes at Baeknyeon Market every month.</p>${picture('백년푸드31.png', 'Baeknyeon Food branding')}</article></section>`;
}

function mapPage() {
  const services = [
    ['NAVER Map', 'https://naver.me/Gn0aUll3', 'MAP1.png'],
    ['KakaoMap', 'https://place.map.kakao.com/1134962924', 'MAP2.png'],
    ['Google Maps', 'https://maps.app.goo.gl/6NN2aJmoXdmvwsnz7', 'MAP3.png'],
  ];
  const mapId = 'MKMAP.jpg';
  return `<section class="wrap directions"><h1>Getting Here</h1><div class="directions-grid"><div><div class="arrival-layout"><div class="address"><div><strong>Address |</strong> 141 Suyu-dong, Gangbuk-gu, Seoul</div></div>
  ${picture('MAP.jpg', 'Directions to Baeknyeon Market', 'class="arrival-map"')}
  <div class="map-links">${services.map(([name, href, icon]) => `<a href="${href}" target="_blank" rel="noopener">${picture(icon, 'Open in ' + name)}</a>`).join('')}</div></div>
  <div class="transport contact"><img src="../assets/icon10.svg" alt=""><div><p><b>Baeknyeon Market Customer Service Center</b> | 45 Dobong-ro 97-gil, Gangbuk-gu, Seoul<br><a href="tel:029943794">02-994-3794</a></p><p><b>Baeknyeon Market Cultural Tourism Development Team</b><br><a href="tel:029039110">02-903-9110</a></p></div></div></div>
  <div class="transport-list">
  <article class="transport"><img src="../assets/icon7.svg" alt=""><div><h2>Subway</h2><p><b>Line 4, Suyu Station, Exit 8</b><br>Go straight for 150 m, cross at the crosswalk, then turn left and continue for 250 m.</p></div></article>
  <article class="transport"><img src="../assets/icon8.svg" alt=""><div><h2>Bus</h2><p><b>Suyu 3-dong Post Office bus stop</b><br>36, 118, 133, 1138, 8101<br>101, 107, 130, 140, 141, 142, 150, 160</p></div></article>
  <article class="transport"><img src="../assets/icon9.svg" alt=""><div><h2>By Car and Parking</h2><p><b>① Cantavil Suyu Palace | Paid</b><br>12-13 Hancheon-ro 148-gil, Gangbuk-gu, Seoul</p><p><b>② Baeknyeon Market temporary parking on Hancheon-ro | Free</b><br>1048–1084 Hancheon-ro, Gangbuk-gu, Seoul</p><p><b>③ Gangbuk-gu Office public parking lot | Paid</b><br>10 Hancheon-ro 139ga-gil, Gangbuk-gu, Seoul</p></div></article>
  </div></div></section>
  <section class="wrap market-map"><h2>Market Map</h2><p>Zoom in to see where each shop is located.</p><button type="button" class="map-preview" aria-label="Enlarge shop map">${picture(mapId, 'Baeknyeon Market shop map', 'loading="lazy"')}</button><dialog><form method="dialog"><button aria-label="Close map">×</button></form><div class="zoom-actions"><button type="button" data-zoom="-0.25" aria-label="Zoom out">−</button><button type="button" data-zoom="0.25" aria-label="Zoom in">+</button></div><div class="map-scroll">${picture(mapId, 'Baeknyeon Market shop map')}</div></dialog></section>`;
}

function tavern() {
  return `<section class="wrap tavern" aria-label="Baeknyeon Tavern">
    <div class="tavern-images">
      <div class="tavern-intro">
        ${picture('백년막걸리1.png', 'Two pouches of Baeknyeon Tavern makgeolli powder', 'width="2289" height="2584"')}
        <div class="tavern-copy">
          <h1>Baeknyeon Tavern<br><strong>Makgeolli</strong></h1>
          <p>A <strong>makgeolli powder</strong> made with ripe red prickly pear and Korean rice.<br>Just add water to the pouch.</p>
          <ul class="tavern-ingredients">
            <li>100% Korean rice</li>
            <li>1.5% prickly pear powder</li>
          </ul>
          <a class="tavern-details-image-link" href="#tavern-details">${picture('makgeolli-details-button-en.png', 'View Product Details', 'width="1563" height="247"')}</a>
        </div>
      </div>
      <section id="tavern-details" aria-label="Baeknyeon Tavern product details">
        ${picture('makgeolli-details-01-en-v2.png', 'Baeknyeon Tavern makgeolli powder product details 1', 'width="860" height="4930" loading="lazy"')}
        ${picture('makgeolli-details-02-en.png', 'Baeknyeon Tavern makgeolli powder product details 2', 'width="860" height="5048" loading="lazy"')}
      </section>
    </div></section>`;
}

const pages = {
  'brand.html': ['Brand', brand],
  'map.html': ['Market Map', mapPage],
  'tavern.html': ['Baeknyeon Tavern', tavern],
};
const [title, render] = pages[page] || ['Baeknyeon Market', home];
if (pages[page]) document.title = `${title} | Baeknyeon Market`;
document.querySelector('#main').innerHTML = render();

document.body.insertAdjacentHTML('beforeend', '<button class="back-top" type="button" aria-label="Back to top" hidden><span aria-hidden="true"></span></button>');
