# 백년시장 웹사이트
HTML, CSS, JavaScript로 제작한 정적 사이트입니다. 별도 설치나 빌드가 필요 없습니다.

## GitHub Pages
1. 압축을 풉니다. `index.html`이 저장소 최상위에 오도록 폴더 안의 파일을 모두 올립니다.
2. 저장소의 **Settings → Pages → Build and deployment**에서 **Deploy from a branch**를 선택합니다.
3. 브랜치를 `main`, 폴더를 `/(root)`로 선택하고 저장합니다.

## 이미지 교체
사이트에 표시되는 사진, 지도, 로고, 캐릭터, SNS 아이콘은 `assets/`에서 불러옵니다. 같은 이름으로 파일을 교체하면 코드 수정 없이 반영됩니다. 다른 이름으로 교체할 경우 `site-ko.js`와 `en/site-en.js`에서 파일명을 함께 바꿔 주세요.

한글 홈은 `index.html`, 영문 홈은 `en/index.html`입니다. 상단의 언어 버튼은 같은 페이지의 한글·영문 버전을 연결합니다. 시장 지도와 백년주막 제품 상세 이미지는 두 언어가 함께 사용합니다. 백년나이트는 외부 링크입니다. 브랜드 PNG 묶음은 assets 폴더의 ZIP으로 제공됩니다.
