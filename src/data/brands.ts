import type { BrandSlug } from "./books";

export type Brand = {
  slug: BrandSlug;
  name: string;
  english: string;
  fields: string;
  statement: string;
  description: string;
  color: string;
  values: string[];
  categories: string[];
  manuscriptFit: string;
  parentPublisher: string;
};

export const brands: Brand[] = [
  {
    slug: "economic-books",
    name: "이코노믹북스",
    english: "ECONOMIC BOOKS",
    fields: "경제 · 경영 · 비즈니스 · 마케팅",
    statement: "세상을 읽는 단단한 관점",
    description: "복잡한 시대를 이해하고 더 나은 선택을 돕는 지식의 책을 만듭니다.",
    color: "navy",
    values: ["전문성", "통찰", "신뢰"],
    categories: ["경제", "경영", "비즈니스", "마케팅"],
    manuscriptFit: "현장 경험과 분명한 관점으로 독자의 판단을 돕는 논픽션 원고",
    parentPublisher: "이코노믹북스 출판 그룹",
  },
  {
    slug: "amazon-books",
    name: "아마존북스",
    english: "AMAZON BOOKS",
    fields: "에세이 · 어학 · 실용",
    statement: "오늘의 삶에 가까운 책",
    description: "배움과 일상에 생기를 더하는 친근하고 쓸모 있는 책을 만듭니다.",
    color: "terracotta",
    values: ["대중성", "실용성", "활력"],
    categories: ["에세이", "어학", "실용"],
    manuscriptFit: "쉽게 읽히면서 오늘의 생활에 바로 적용할 수 있는 에세이·교육·실용 원고",
    parentPublisher: "이코노믹북스 출판 그룹",
  },
  {
    slug: "jipsajae",
    name: "집사재",
    english: "JIPSAJAE",
    fields: "소설 · 에세이 · 건강",
    statement: "마음 곁에 오래 머무는 이야기",
    description: "사람의 내면과 삶의 온기를 깊이 들여다보는 책을 만듭니다.",
    color: "green",
    values: ["문학성", "삶", "휴식"],
    categories: ["소설", "에세이", "건강"],
    manuscriptFit: "인간과 삶을 깊이 바라보며 독자 곁에 오래 머무는 문학·회복 원고",
    parentPublisher: "이코노믹북스 출판 그룹",
  },
];
