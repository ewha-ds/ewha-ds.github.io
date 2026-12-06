/*
  댓글 (giscus · https://giscus.app)

  - 댓글은 이 저장소의 GitHub Discussions에 저장됩니다. 서버·비용 없음, 댓글 작성은 GitHub 로그인 필요.
  - 켜려면: ① 저장소 Settings → General → Features → Discussions 체크
            ② https://github.com/apps/giscus 앱을 이 저장소에 설치
            ③ https://giscus.app 에서 저장소 입력 → 나오는 data-category-id 를 아래 GISCUS_CATEGORY_ID 에 붙여넣기
  - GISCUS_CATEGORY_ID 가 비어 있으면 댓글 영역이 아예 보이지 않습니다 (화면은 댓글 없던 때와 동일).
  - 글 하나 = Discussion 하나 (글 주소 기준으로 자동 생성). 댓글 삭제·관리는 저장소 Discussions 탭에서.
*/
export const GISCUS_REPO = "ewha-ds/ewha-ds.github.io";
export const GISCUS_REPO_ID = "R_kgDOUBJ5Ww";
export const GISCUS_CATEGORY = "Announcements";
export const GISCUS_CATEGORY_ID = "DIC_kwDOUBJ5W84DMzjo";

export const commentsEnabled = Boolean(GISCUS_REPO_ID && GISCUS_CATEGORY_ID);
