# 백년택일 릴스 28편

2026년 12월 15일 ~ 12월 28일, 하루 두 편씩 올리는 릴스 28편 작업용 웹앱입니다.

**주소: https://liamerica100-droid.github.io/taekil-cards/reels/**

- 왼쪽 **캡션 복사**: 인스타그램 캡션 전체를 클립보드로 복사 (`복사됨 ✓`)
- 오른쪽 **영상 다운**: `videos/EPxx_reel.mp4` 를 폰 다운로드 폴더로 저장 (갤러리/파일 앱에서 확인)
- **완료 체크**: 올린 편을 기기에 표시 (localStorage)
- 필터: 전체 / 1주차 / 2주차 / 미완료 / 완료
- 크롬에서 "홈 화면에 추가"로 앱처럼 설치 (PWA)

## 구성

```
index.html         앱 화면 + 28편 데이터
manifest.json      PWA 설정
sw.js              앱 셸 캐시 (영상은 캐시하지 않음)
icon-192.png        앱 아이콘
icon-512.png        앱 아이콘
videos/EP01~28_reel.mp4   릴스 28편 (9:16, 합계 약 13MB)
```

## 고치는 방법

이 폴더는 GitHub `liamerica100-droid/taekil-cards` 저장소의 `reels/` 이고, 그대로 GitHub Pages로 배포됩니다. 영상을 바꾸려면 `videos/` 의 같은 이름 파일을 교체하고, 화면·캡션을 바꾸려면 `index.html` 을 고친 뒤 커밋·푸시하면 1분 안에 반영됩니다(서비스 워커는 네트워크 우선이라 새로고침하면 최신이 뜹니다).
