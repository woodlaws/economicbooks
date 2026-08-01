export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  profileImage: string;
  sample: boolean;
};

export const authors: Author[] = [
  { slug: "kim-do-yoon", name: "김도윤", role: "경제·경영 저자", bio: "변화하는 시장과 조직의 선택을 연구한다는 설정의 샘플 저자입니다.", initials: "ㄱㄷ", profileImage: "", sample: true },
  { slug: "lee-seo-jin", name: "이서진", role: "에세이스트", bio: "일과 삶의 조용한 장면을 기록한다는 설정의 샘플 저자입니다.", initials: "ㅇㅅ", profileImage: "", sample: true },
  { slug: "park-hae-in", name: "박해인", role: "브랜드 전략가", bio: "브랜드의 언어와 고객 경험을 다룬다는 설정의 샘플 저자입니다.", initials: "ㅂㅎ", profileImage: "", sample: true },
  { slug: "sara-kim", name: "Sara Kim", role: "영어 교육 저자", bio: "일상에서 바로 쓰는 영어를 가르친다는 설정의 샘플 저자입니다.", initials: "SK", profileImage: "", sample: true },
  { slug: "choi-ye-rin", name: "최예린", role: "소설가", bio: "계절과 관계의 결을 섬세하게 그린다는 설정의 샘플 저자입니다.", initials: "ㅊㅇ", profileImage: "", sample: true },
  { slug: "jung-yu-na", name: "정유나", role: "실용·어학 저자", bio: "배움이 일상에 자연스럽게 이어지는 방법을 쓴다는 설정의 샘플 저자입니다.", initials: "ㅈㅇ", profileImage: "", sample: true },
  { slug: "han-seo-woo", name: "한서우", role: "소설·건강 저자", bio: "삶의 회복과 관계를 이야기한다는 설정의 샘플 저자입니다.", initials: "ㅎㅅ", profileImage: "", sample: true },
];

/** 공식 프로필과 연결 도서가 확인된 저자만 공개합니다. */
export const publicAuthors = authors.filter((author) => !author.sample);
