/*
  학생회 캐릭터 (제5대 DA:ON, 2027).
  이미지: public/images/characters/{character}-{mood}.png (배경 투명 PNG)

  학생회가 바뀌어 캐릭터를 바꾸려면
    1. public/images/characters/ 의 이미지를 같은 이름으로 덮어쓰거나,
    2. 새 이름으로 올리고 아래 목록(CHARACTERS)을 고치면 됩니다.
  캐릭터를 쓰는 곳: 빈 목록 화면(EmptyState), 404, 반응 버튼(Reactions), 이스터에그(EasterEggs).
  쓰는 곳마다 어떤 표정을 쓰는지는 아래 USES 에 모여 있습니다.
  line: 푸터 5번 이스터에그 말풍선 대사
  fx: 그때 캐릭터 움직임 (EasterEggs.astro 의 .fx-이름 애니메이션)
  bits: 주변에 떠오르는 장식 (notes 음표, hearts 하트, zzz, sparkles 반짝이, question ?, exclaim !, confetti 색종이, 빈칸 = 없음)
*/

export const CHARACTERS = [
  {
    key: "nori",
    name: "노리",
    team: "문화국",
    moods: [
      { key: "excited", label: "신남", line: "오늘 행사 있는 날이지?!", fx: "hop", bits: "" },
      { key: "wink", label: "윙크", line: "다음 행사에서 만나요~", fx: "tilt", bits: "" },
      { key: "sing", label: "노래", line: "랄랄라, 오늘 기분 최고!", fx: "sway", bits: "notes" },
      { key: "surprised", label: "깜짝", line: "헉, 여기 숨어 있는 거 어떻게 알았어?", fx: "jolt", bits: "exclaim" },
      { key: "love", label: "반함", line: "이 사이트 너무 좋아...", fx: "beat", bits: "hearts" },
      { key: "sleep", label: "쿨쿨", line: "행사 준비하다 잠들었어요... 쿨쿨", fx: "breathe", bits: "zzz" },
    ],
  },
  {
    key: "nanu",
    name: "나누",
    team: "복지국",
    moods: [
      { key: "yum", label: "냠냠", line: "냠냠, 간식 나눔 날이 제일 좋아", fx: "chew", bits: "" },
      { key: "share", label: "나눔", line: "이거 하나 가져가세요!", fx: "offer", bits: "hearts" },
      { key: "wink", label: "윙크", line: "복지국은 늘 여기 있어요~", fx: "tilt", bits: "" },
      { key: "squish", label: "말랑", line: "말랑말랑, 한번 눌러 보세요", fx: "squish", bits: "" },
      { key: "teary", label: "울먹", line: "간식이 벌써 다 떨어졌어요...", fx: "tremble", bits: "" },
      { key: "sleep", label: "쿨쿨", line: "배불러서 졸려요... 쿨쿨", fx: "breathe", bits: "zzz" },
    ],
  },
  {
    key: "tami",
    name: "탐이",
    team: "학술국",
    moods: [
      { key: "focus", label: "집중", line: "지금 코드 돌리는 중이에요. 쉿!", fx: "nod", bits: "" },
      { key: "eureka", label: "깨달음", line: "아하, p-value가 이런 뜻이었구나!", fx: "pop", bits: "sparkles" },
      { key: "curious", label: "갸우뚱", line: "이 오류는 왜 나는 걸까...?", fx: "tiltq", bits: "question" },
      { key: "allnighter", label: "밤샘", line: "시험 기간엔 원래 밤새는 거 맞죠...?", fx: "droop", bits: "" },
      { key: "pass", label: "합격", line: "과제 통과! 오늘은 일찍 잘래요", fx: "hop", bits: "confetti" },
      { key: "wink", label: "윙크", line: "다음 글은 탐이가 준비할게요", fx: "tilt", bits: "" },
    ],
  },
  {
    key: "ali",
    name: "알리",
    team: "전체공지",
    moods: [
      { key: "shout", label: "외침", line: "새 소식 나왔어요! NEWS 확인!", fx: "shake", bits: "" },
      { key: "shine", label: "반짝", line: "반짝, 좋은 아이디어가 떠올랐어요", fx: "glow", bits: "sparkles" },
      { key: "surprised", label: "깜짝", line: "헉, 이걸 찾아냈어요?", fx: "jolt", bits: "exclaim" },
      { key: "wink", label: "윙크", line: "학생회 인스타도 팔로우해 주세요~", fx: "tilt", bits: "" },
      { key: "off", label: "꺼짐", line: "전구 충전 중... 잠시만요", fx: "flicker", bits: "" },
      { key: "please", label: "부탁", line: "설문 참여 꼭 부탁드려요!", fx: "bow", bits: "" },
    ],
  },
] as const;

export const characterSrc = (character: string, mood: string) =>
  `/images/characters/${character}-${mood}.png`;

// 이스터에그용: 24개 표정 전체 목록
export const ALL_MOODS = CHARACTERS.flatMap((c) =>
  c.moods.map((m) => ({
    src: characterSrc(c.key, m.key),
    character: c.key,
    name: c.name,
    label: m.label,
    line: m.line,
    fx: m.fx,
    bits: m.bits,
  })),
);

// 쓰는 곳별 표정
export const USES = {
  // 글이 없는 카테고리 목록
  emptyList: { character: "tami", mood: "allnighter", alt: "밤샘 중인 탐이" },
  // 공개 전 글이 없는 미리보기 목록
  emptyPreview: { character: "nanu", mood: "sleep", alt: "자고 있는 나누" },
  // 404
  notFound: { character: "nori", mood: "surprised", alt: "깜짝 놀란 노리" },
  // daon 행진에 나오는 네 캐릭터
  parade: [
    { character: "nori", mood: "excited" },
    { character: "nanu", mood: "yum" },
    { character: "tami", mood: "pass" },
    { character: "ali", mood: "shout" },
  ],
  // 미니게임 시작·종료 화면의 캐릭터 소개 (좌우 대칭인 표정이어야 이름과 가운데가 맞음)
  intro: [
    { character: "nori", mood: "excited" },
    { character: "nanu", mood: "yum" },
    { character: "tami", mood: "focus" },
    { character: "ali", mood: "shine" },
  ],
} as const;

/*
  반응 버튼. key는 저장소(Cloudflare)에 저장되는 이름이라 한번 정하면 바꾸지 마세요.
  캐릭터 그림과 문구(label)는 바꿔도 기존 숫자가 유지됩니다.
*/
export const REACTIONS = [
  { key: "insight", label: "유익해요", character: "tami", mood: "eureka" },
  { key: "love", label: "좋아요", character: "nori", mood: "love" },
  { key: "new", label: "새로워요", character: "ali", mood: "shine" },
  { key: "cheer", label: "응원해요", character: "nanu", mood: "share" },
] as const;
