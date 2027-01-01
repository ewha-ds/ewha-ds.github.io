import type { CollectionEntry } from "astro:content";

type NewsItem = CollectionEntry<"news">;

/*
  소식 종류 이름. 순서대로 목록 필터 버튼에 표시됩니다.
  종류를 추가하려면 세 곳을 함께 수정하세요:
    1. 여기
    2. src/content.config.ts 의 news.type
    3. .pages.yml news 컬렉션의 type 선택지
*/
export const NEWS_TYPES = [
  { key: "EVENT", label: "행사 소식" },
  { key: "PROGRAM", label: "학과 사업" },
  { key: "GENERAL", label: "학생회" },
] as const;

export const newsTypeLabel = (type: NewsItem["data"]["type"]) =>
  NEWS_TYPES.find((t) => t.key === type)?.label ?? type;

// 고정 소식 먼저, 그다음 최신순
export const sortNews = (a: NewsItem, b: NewsItem) =>
  Number(b.data.pinned) - Number(a.data.pinned) ||
  b.data.date.getTime() - a.data.date.getTime();
