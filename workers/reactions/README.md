# 반응 버튼 저장소 (Cloudflare Worker)

글·소식 아래 캐릭터 반응 버튼의 숫자를 저장합니다. Cloudflare 무료 요금제로 충분합니다.
사이트 쪽 주소 설정은 `src/lib/reactions.ts` 한 줄이고, 비워두면 반응 버튼이 보이지 않습니다.

## 현재 설치 상태

- Cloudflare 계정: 학술국 공용 Gmail(dsbloom) 계정
- 주소: https://ewhads-reactions.ewhads.workers.dev (workers.dev 하위 주소 `ewhads`)
- D1 데이터베이스: `ewhads-reactions` (id는 `wrangler.toml`)
- 코드를 고친 뒤에는 이 폴더에서 `npx wrangler login` 후 `npx wrangler deploy`

## 처음 설치 (한 번만)

1. 학생회 공용 메일로 https://dash.cloudflare.com 에 가입합니다.
2. 터미널에서:

```
cd workers/reactions
npx wrangler login                          # 브라우저에서 Cloudflare 로그인 허용
npx wrangler d1 create ewhads-reactions     # 출력된 database_id 를 wrangler.toml 에 붙여넣기
npx wrangler d1 execute ewhads-reactions --remote --file=schema.sql
npx wrangler deploy                         # 끝에 https://ewhads-reactions.…workers.dev 주소가 나옴
```

3. 나온 주소를 `src/lib/reactions.ts` 의 `REACTIONS_ENDPOINT` 에 넣고 push 하면 버튼이 나타납니다.

## 알아둘 것

- 반응 종류는 `worker.js` 의 `KEYS` 와 `src/lib/characters.ts` 의 `REACTIONS` key 가 같아야 합니다. key 를 바꾸면 기존 숫자와 연결이 끊깁니다. 그림과 문구는 바꿔도 됩니다.
- 사이트 주소(도메인)를 바꾸면 `worker.js` 의 `ORIGINS` 에 새 주소를 추가하고 `npx wrangler deploy` 를 다시 실행합니다.
- 로그인이 없어서 같은 사람이 여러 번 누르는 것을 완벽히 막지는 못합니다 (브라우저마다 한 번).
- 저장소가 멈추거나 주소가 틀려도 사이트는 정상이고 반응 버튼만 숨겨집니다.
- 학생회가 바뀌면 Cloudflare 계정(공용 메일)을 인수인계 목록에 넣어 주세요.
