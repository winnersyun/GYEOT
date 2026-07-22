# 곁 GYEOT — Premium Life Partner

상위 시니어를 위한 프리미엄 라이프 파트너 멤버십 "곁(GYEOT)" 소개 랜딩 페이지입니다.
정적 HTML/CSS/JS로 제작되었으며, 별도의 빌드 과정 없이 Netlify에 바로 배포됩니다.

## 프로젝트 구조

```
gyeot-site/
├── index.html          # 메인 랜딩 페이지
├── css/
│   └── style.css       # 전체 스타일
├── js/
│   └── main.js         # 스크롤 애니메이션, 모바일 메뉴 동작
├── images/              # 히어로/동행 순간 사진
├── favicon.svg          # 브랜드 엠블럼 파비콘
├── netlify.toml          # Netlify 배포 설정
└── README.md
```

## 배포 방법 (GitHub → Netlify 자동 배포)

1. 이 폴더 내용을 GitHub 저장소에 push
   ```bash
   git add -A
   git commit -m "설명"
   git push
   ```
2. Netlify 대시보드 → "Add new site" → "Import an existing project" → GitHub 저장소 선택
3. Build command는 비워두고 Publish directory는 `/` (루트)
4. 이후로는 push할 때마다 Netlify가 자동으로 재배포합니다.

## 주의사항

이 페이지는 사업 소개용 초안입니다. 실제 서비스 조건·가격·계약 내용은 변경될 수 있으며,
사업자등록·보험·파트너 위촉계약 등 법률·세무·노무 관련 사항은 전문가(세무사·노무사·변호사)의
최종 확인을 거쳐 운영되어야 합니다.
