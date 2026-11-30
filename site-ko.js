const links = [
  ['Home', './index.html'], ['브랜드', './brand.html'], ['시장지도', './map.html'],
  ['백년주막', './tavern.html'], ['백년나이트', 'https://www.100night.com/', true],
];
const active = './' + page;
const logo = '<a class="logo" href="./index.html"><img src="assets/logo.svg" alt="백년시장 홈"></a>';
const social = [
  ['카카오톡 채널', 'https://pf.kakao.com/_xaxhFen', 'icon1.svg'],
  ['인스타그램', 'https://www.instagram.com/100yearsmarket', 'icon2.svg'],
  ['공식유튜브', 'https://www.youtube.com/@백년시장', 'icon3.svg'],
].map(([label, href, icon]) => `<a href="${href}" target="_blank" rel="noopener"><img class="social-icon" src="${media(icon)}" alt="">${label}</a>`).join('');

const navigation = `<nav aria-label="사이트">${links.map(([label, href, newTab]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ''}${newTab ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`).join('')}</nav>`;
document.querySelector('#header').innerHTML = `<div class="header-inner">${logo}<div class="desktop-menu">${navigation}</div>${languageSwitcher}<button class="menu-toggle" type="button" aria-label="메뉴 열기" aria-controls="mobile-menu" aria-expanded="false"><span aria-hidden="true"></span></button></div><dialog id="mobile-menu" aria-label="사이트 메뉴"><form method="dialog"><button type="submit" aria-label="메뉴 닫기" autofocus>×</button></form>${navigation}</dialog>`;
document.querySelector('#footer').innerHTML = `<div class="footer-inner">${logo}<div><div class="social">${social}</div><p>*백년시장 소식은 카카오톡 채널과 SNS를 확인해 주세요.</p></div></div><div class="copyright">© 2025 백년시장. All rights reserved.</div>`;

const shops = [
  ['농산물', '싱싱한 야채와 과일,<br>바로 골라가세요.', 'https://naver.me/GrentAPU', 'mk1.jpg'],
  ['축산물', '잘 손질된 신선한 고기,<br>식탁에 행복을 더하세요.', 'https://naver.me/5UTeCIib', 'mk2.jpg'],
  ['수산물', '바다의 싱그러움 그대로<br>믿고 먹는 백년시장 수산물', 'https://naver.me/xJG1YNUN', 'mk3.jpg'],
  ['식료품', '없는 게 없는 생활 먹거리,<br>알뜰하게 만나보세요.', 'https://naver.me/52cGuPHl', 'mk4.jpg'],
  ['공산품', '생활에 꼭 필요한 공산품도<br>다 준비되어 있어요.', 'https://naver.me/xcAlwsbP', 'mk5.jpg'],
  ['식당', '시장 구경에 빠질 수 없는<br>따뜻하고 든든한 한 끼', 'https://naver.me/FYqgZCmK', 'mk6.jpg'],
];

function home() {
  return `<section class="hero"><div><h1>낮과 밤이 모두 즐거운<br><strong>백년시장</strong></h1><p>서울 강북구 수유동 로컬 맛집의 성지<br>전통과 오늘이 만나는 시장</p><div class="social">${social}</div></div>
  ${picture('introimg.png', '장을 보는 사람들')}</section>
  <div class="wave" aria-hidden="true"></div>
  <section class="history">${picture('백년시장 전경.jpg', '백년시장 전경', 'class="history-photo"')}<div class="history-inner"><h2><span>1970</span>전통이 살아있는 <strong>백년시장</strong></h2><div><p>1970년대부터 강북구 수유동 주민들의 삶과 함께해 온 백년시장은 신선한 먹거리와 생활용품, 다양한 간식과 분식, 그리고 사람들의 정이 가득한 전통시장입니다. 최근에는 백년시장이 문화관광형시장 육성사업에 선정되어, 전통의 매력과 현대적인 편리함을 더한 로컬 명소로 자리잡고 있습니다.</p><dl><div class="history-detail"><dt>영업 시간</dt><dd>매일 08:00 – 21:00</dd></div><div class="history-detail"><dt>주 소</dt><dd>서울 강북구 수유동 141</dd></div><div class="history-detail"><dt>이용 안내</dt><dd>예약·배달 가능 / 휠체어 이용 편리 / 포장·주차 가능 / 반려동물 동반 OK / 무료 와이파이 제공</dd></div></dl></div></div></section>
  <section class="wrap shops"><h2>점포 안내</h2><p>오늘은 어떤 걸 사러 오셨나요? 아래 버튼을 누르면 백년시장 사장님들의 가게를 네이버 지도에서 바로 만나실 수 있어요.</p><div class="shop-grid">
  ${shops.map(([name, description, href, id]) => `<article><a aria-label="${name} 점포 네이버 지도" href="${href}" target="_blank" rel="noopener">${picture(id, name, 'loading="lazy"')}</a><h3>${name}</h3><p>${description}</p></article>`).join('')}</div></section>
  <section class="visit"><p>보는 재미, 먹는 즐거움, 좋은 물건이 있는</p><h2><strong>백년시장</strong>으로 장보러 오세요!</h2>${picture('market.png', '강북구 수유동 백년시장', 'loading="lazy"')}</section>`;
}

const characters = [
  ['수백이.png', '안녕하세요!<br>백년시장 수백이에요!', '낮에 만나는 수백이는 우리가 아는 갈색 수달 그대로예요. 시장 구석구석을 돌아다니며 맛난 음식 냄새 맡고, 손님들에게 장바구니 길도 안내해주는 순둥순둥한 전통시장 수호자죠.'],
  ['수백이나이트.png', '짜잔!<br>백년나이트 모드 ON!', '해가 지면… 수백이는 신비한 ‘야시장 모드’로 변신합니다! 백년시장이 “낮과 밤이 모두 즐거운 시장”인 것처럼, 수백이도 밤이 오면 시원한 파란빛으로 번쩍! 그래서 백년나이트 포스터 속 수백이는 늘 파란색. “낮엔 갈색, 밤엔 블루”가 수백이의 시그니처랍니다.'],
  ['당근이.png', '백년시장의 홍반장<br>청년상인 당근이', '백년시장에 무슨 일이 생기면 가장 먼저 나타나는 청년상인! 언제 어디서나 성실하게 뛰어다니는 스타일이라 상인들 사이에서는 “백년시장의 엔진”이라고 불려요.'],
  ['무우.png', '말수는 적지만 마음 따듯한<br>청년 상인 무우', "시장 일이라면 누구보다 앞장서는 백년시장의 진짜 히든 히어로! '이건 서비스예요.' 하고 무심하게 덤을 챙겨주는 무우는 시장을 지키는 듬직한 존재예요."],
];
function brand() {
  return `<section class="brand-intro spread"><div class="brand-mark"><img src="assets/MI.svg" alt="백년시장 브랜드 심볼"></div><div><h1>브랜드 스토리</h1><p><strong>백년시장의 가치와 이야기를 담은 로고와 마스코트를 소개합니다.</strong></p><p>백년시장의 심볼마크는 '청년이 함께하는 시장, 젊음이 시작되는 시장'을 컨셉으로 100년이 넘도록 이어지는 한결같은 시장을 의미합니다. 새롭게 재탄생하는 역동의 의미로 파랑색을 메인컬러로 설정했으며, 백년시장의 특색을 살린 판매상품을 함축적으로 표현한 심볼과 어우러져 새로운 도약을 준비하는 백년시장의 의지를 담았습니다.</p><div class="brand-downloads"><a class="pill" target="_blank" rel="noopener" href="${media("백년시장 MI 매뉴얼.pdf")}">PDF 다운로드</a> <a class="pill" download="백년시장 MI PNG.zip" href="${media("백년시장 MI PNG.zip")}">PNG 다운로드</a></div></div></section>
  <section class="spread mascot"><div class="mascot-intro"><h2>백년시장의 마스코트<br>수백이와 든든한 친구들</h2><p>우이천의 수달에서 영감을 받은 수백이는 시장과 지역 곳곳의 이야기를 들려주는 백년시장의 귀여운 마스코트입니다. 수백이와 함께 백년시장을 만나보세요.</p><a class="pill" target="_blank" rel="noopener" href="${media("백년시장_마스코트.pdf")}">PDF 다운로드</a></div>
  ${characters.map(([id, title, description]) => `<article><div><h3>${title}</h3><p>${description}</p></div>${picture(id, '', 'loading="lazy"')}</article>`).join('')}</section>
  <section class="wrap campaigns"><article><h2>백년 나이트 야시장</h2><p>밤에는 신나는 야시장으로 변신하는 백년나이트 야시장!</p>${picture('백년나이트.png', '백년나이트 브랜딩')}</article><article><h2>백년푸드31</h2><p>백년시장에는 매달 새로운 메뉴가 펼쳐진다!</p>${picture('백년푸드31.png', '백년푸드 브랜딩')}</article></section>`;
}

function mapPage() {
  const services = [
    ['네이버지도', 'https://naver.me/Gn0aUll3', 'MAP1.png'],
    ['카카오맵', 'https://place.map.kakao.com/1134962924', 'MAP2.png'],
    ['구글맵', 'https://maps.app.goo.gl/6NN2aJmoXdmvwsnz7', 'MAP3.png'],
  ];
  const mapId = 'MKMAP.jpg';
  return `<section class="wrap directions"><h1>오시는 길</h1><div class="directions-grid"><div><div class="arrival-layout"><div class="address"><div><strong>주 소 |</strong> 서울특별시 강북구 수유동 141</div></div>
  ${picture('MAP.jpg', '백년시장 오시는 길', 'class="arrival-map"')}
  <div class="map-links">${services.map(([name, href, icon]) => `<a href="${href}" target="_blank" rel="noopener">${picture(icon, name + ' 바로가기')}</a>`).join('')}</div></div>
  <div class="transport contact"><img src="assets/icon10.svg" alt=""><div><p><b>백년시장 고객지원센터</b> | 서울 강북구 도봉로97길 45<br><a href="tel:029943794">02-994-3794</a></p><p><b>백년시장 문화관광형시장 육성사업단</b><br><a href="tel:029039110">02-903-9110</a></p></div></div></div>
  <div class="transport-list">
  <article class="transport"><img src="assets/icon7.svg" alt=""><div><h2>지하철</h2><p><b>4호선 수유역 8번 출구</b><br>150m 직진, 횡단보도 건너 좌회전 250m</p></div></article>
  <article class="transport"><img src="assets/icon8.svg" alt=""><div><h2>버스</h2><p><b>수유3동우체국 정류장</b><br>36, 118, 133, 1138, 8101<br>101, 107, 130, 140, 141, 142, 150, 160</p></div></article>
  <article class="transport"><img src="assets/icon9.svg" alt=""><div><h2>차량(주차정보)</h2><p><b>① 칸타빌수유팰리스 | 유료</b><br>서울시 강북구 한천로148길 12-13</p><p><b>② 백년시장 한천로 임시허용주차장 | 무료</b><br>서울시 강북구 한천로1048~1084</p><p><b>③ 강북구청 시범공영주차장 | 유료</b><br>서울 강북구 한천로139가길 10</p></div></article>
  </div></div></section>
  <section class="wrap market-map"><h2>시장 지도</h2><p>*지도를 확대하면 점포 위치를 자세히 보실 수 있어요.</p><button type="button" class="map-preview" aria-label="점포 지도 확대">${picture(mapId, '백년시장 점포 지도', 'loading="lazy"')}</button><dialog><form method="dialog"><button aria-label="지도 닫기">×</button></form><div class="zoom-actions"><button type="button" data-zoom="-0.25" aria-label="축소">−</button><button type="button" data-zoom="0.25" aria-label="확대">+</button></div><div class="map-scroll">${picture(mapId, '백년시장 점포 지도')}</div></dialog></section>`;
}

function tavern() {
  return `<section class="wrap tavern" aria-label="백년주막">
    <div class="tavern-images">
      <div class="tavern-intro">
        ${picture('백년막걸리1.png', '백년주막 막걸리 파우더 파우치 두 개', 'width="2289" height="2584"')}
        <div class="tavern-copy">
          <h1>${picture('백년막걸리2.png', '백년주막 막걸리', 'width="1659" height="535"')}</h1>
          <p>붉게 익은 백년초와 우리쌀로 만든 <strong>막걸리 파우더</strong><br>파우치에 물을 부어 간편하게 마실 수 있어요.</p>
          <ul class="tavern-ingredients">
            <li>100% 국내산 쌀</li>
            <li>백년초 분말 1.5%</li>
          </ul>
          <a class="tavern-details-link" href="#tavern-details">제품상세보기 <span aria-hidden="true">⬇</span></a>
        </div>
      </div>
      <section id="tavern-details" aria-label="백년주막 제품 상세 안내">
        ${picture('makgeolli-details-01-ko-v2.png', '백년주막 막걸리 파우더 상세 안내 1', 'width="860" height="4930" loading="lazy"')}
        ${picture('261121상세페이지02.png', '백년주막 막걸리 파우더 상세 안내 2', 'width="860" height="5048" loading="lazy"')}
      </section>
    </div></section>`;
}

const pages = {
  'brand.html': ['브랜드', brand],
  'map.html': ['시장지도', mapPage],
  'tavern.html': ['백년주막', tavern],
};
const [title, render] = pages[page] || ['백년시장', home];
if (pages[page]) document.title = `${title} | 백년시장`;
document.querySelector('#main').innerHTML = render();

document.body.insertAdjacentHTML('beforeend', '<button class="back-top" type="button" aria-label="맨 위로 이동" hidden><span aria-hidden="true"></span></button>');
