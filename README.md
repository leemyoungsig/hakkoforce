# FERMENT FORCE · 발효의 힘 · 発酵のチカラ

브랜드 소개 사이트. [Astro](https://astro.build)로 만든 정적 사이트이며 Vercel에 배포합니다.

- 한국어: `/` · 일본어: `/ja/`

## 내용 고치는 곳

| 하고 싶은 일 | 고칠 파일 |
|---|---|
| SNS 링크, 이메일, 제품·판매처 링크, 영상 목록 | `src/data/site.ts` |
| 소개 문구, 메뉴 이름 등 화면 글자 (한/일) | `src/i18n/index.ts` |
| 게시물(글) 추가 | `src/content/posts/` 에 `.md` 파일 추가 (`_template.md` 참고) |
| 동경 Tokyo 산책 사진 추가 | 사진은 `public/images/walks/`, 설명은 `src/content/walks/` 에 `.md` 추가 (`_template.md` 참고) |

- 글의 `lang: ko` 는 한국어 화면에, `lang: ja` 는 일본어 화면에 나옵니다.
- `draft: true` 이면 사이트에 나오지 않습니다.
- 파일 이름이 `_` 로 시작하면 무시됩니다(템플릿용).
- GitHub에 푸시하면 Vercel이 자동으로 다시 배포합니다.

## 로컬에서 보기

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/ 에 결과물 생성
```
Node 22.23 이상(권장 24)이 필요합니다.
