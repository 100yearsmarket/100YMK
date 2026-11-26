const isEnglish = document.documentElement.lang === 'en';
const pageName = location.pathname.split('/').filter(Boolean).pop();
const page = !pageName || (isEnglish && pageName === 'en')
  ? 'index.html'
  : pageName.endsWith('.html') ? pageName : `${pageName}.html`;
const media = filename => (isEnglish ? '../assets/' : 'assets/') + encodeURIComponent(filename);
const picture = (filename, alt, attributes = '') => `<img src="${media(filename)}" alt="${alt}" ${attributes}>`;

const koreanPage = isEnglish ? '../' + page : './' + page;
const englishPage = isEnglish ? './' + page : './en/' + page;
const languageSwitcher = `<div class="language-switch" role="group" aria-label="${isEnglish ? 'Language' : '언어 선택'}">
  <a href="${koreanPage}" lang="ko" hreflang="ko" aria-label="한국어"${isEnglish ? '' : ' aria-current="page"'}><img src="${media('icon11.svg')}" alt="" width="58" height="30"></a>
  <a href="${englishPage}" lang="en" hreflang="en" aria-label="English"${isEnglish ? ' aria-current="page"' : ''}><img src="${media('icon12.svg')}" alt="" width="58" height="30"></a>
</div>`;
