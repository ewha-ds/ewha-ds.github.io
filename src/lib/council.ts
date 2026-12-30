// 학생회 정보. 값은 src/data/council.json 에 있고 Pages CMS "학생회 정보"에서 고칩니다.
// 학생회가 바뀌면 그 파일만 바꾸면 홈 소개 문구, 연락처, 공지 작성자 표기가 함께 바뀝니다.
import council from "../data/council.json";

function ordinal(n: number) {
  const r100 = n % 100;
  if (r100 >= 11 && r100 <= 13) return `${n}TH`;
  return `${n}${({ 1: "ST", 2: "ND", 3: "RD" } as Record<number, string>)[n % 10] ?? "TH"}`;
}

export const councilNameKo = council.nameKo;
export const councilNameEn = council.nameEn.toUpperCase();

/** 예: 이화여자대학교 제4대 데이터사이언스전공 학생회 피움 */
export const councilFullKo = `이화여자대학교 제${council.generation}대 데이터사이언스전공 학생회 ${council.nameKo}`;

/** 받침 유무에 맞춘 주격 조사. 예: 피움이, 누리가 */
function subjectParticle(word: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (code < 0 || code > 11171) return "이(가)";
  return code % 28 === 0 ? "가" : "이";
}

/** 예: 이화여자대학교 제4대 데이터사이언스전공 학생회 피움이 */
export const councilFullKoSubject = councilFullKo + subjectParticle(council.nameKo);

/** 예: 4TH STUDENT COUNCIL PIUM */
export const councilLineEn = `${ordinal(council.generation)} STUDENT COUNCIL ${councilNameEn}`;

/** 스팸 수집을 피하려고 화면에는 dsbloom2026 [at] gmail [dot] com 형태로 표시 */
export const councilEmailDisplay = council.email
  .replace("@", " [at] ")
  .replace(/\./g, " [dot] ");

export const councilInstagram = council.instagram;
