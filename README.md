# 손토마 디지털 명함

작은 가게와 개인을 위한 홈페이지 제작자 손토마의 디지털 명함입니다. 링크나 QR로 열어 하는 일을 보고 문의할 수 있습니다. 연락처 저장 버튼은 `src/config/card.ts`의 `saveContact`로 켭니다.

카페·미용실·꽃집·공방 화면은 가상의 가게로 만든 샘플입니다.

## 특징

- 업종별 샘플 화면과 배경색이 함께 바뀝니다. 직접 고르면 멈추고, 기기의 움직임 줄이기 설정을 따릅니다.
- 업종마다 샘플 가게 페이지가 있습니다. 오른쪽 위 아이콘으로 리스트, 타일, 풀스크린 모습을 바꿔 볼 수 있습니다.
- QR, 연락처 파일, 링크 미리보기 이미지를 빌드할 때 자동으로 만듭니다.
- 공유 창이 막힌 브라우저에서는 주소를 복사하거나 화면에 보여 줍니다.
- 방문자를 추적하지 않고, 글씨체와 사진을 외부에서 불러오지 않습니다.

## 내용 고치기

[`src/config/card.ts`](src/config/card.ts)를, 샘플 가게는 [`src/config/samples.ts`](src/config/samples.ts)를 고쳐 `main`에 올리면 테스트와 점검을 거쳐 사이트가 갱신됩니다.

## 실행

Node.js 22.23.4 이상이 필요합니다.

```sh
npm install
npm run dev            # http://localhost:4321
npm test
npm run check:publish  # 공개해도 되는지 점검
```

## 만든 도구와 출처

Astro, TypeScript, Vitest. 글씨체는 [Wanted Sans](https://github.com/wanteddev/wanted-sans)(OFL 1.1), 사진은 Unsplash([명함](src/assets/shops/SOURCES.md), [샘플 가게](src/assets/samples/SOURCES.md))입니다.
