import { brands } from "./brands";
import { siteInfo } from "./site";

export const submissionSettings = {
  formUrl: null as string | null,
  consultationUrl: null as string | null,
  submissionEmail: siteInfo.submissionEmail,
  phone: siteInfo.phone,
  privacyPath: "/privacy",
  hero: {
    title: "당신의 원고를 한 권의 책으로 완성합니다",
    description: "완성된 원고부터 아직 아이디어 단계인 출간 기획까지, 가장 적합한 출판 방향을 함께 검토합니다.",
    reviewCta: "원고 검토 신청하기",
    consultationCta: "출판 상담받기",
  },
  finalCta: {
    title: "원고의 현재 단계부터 알려주세요",
    description: "완성 원고, 집필 중인 기획, 전문가의 경험을 담은 책까지 현재 상태에 맞는 출판 방향을 함께 검토합니다.",
  },
} as const;

export const applicantTypes = [
  { id: "formal-review", number: "01", title: "완성 원고 보유자", target: "전체 원고 또는 상당 부분을 집필한 신청자", materials: "원고, 원고 소개, 예상 독자", outcome: "정식 출판 가능성 검토", cta: "완성 원고 검토 신청" },
  { id: "publishing-consultation", number: "02", title: "출간 기획 보유자", target: "주제와 독자는 정했지만 집필 전이거나 집필 중인 신청자", materials: "출간 기획, 목차, 샘플 원고", outcome: "기획 검토 및 책쓰기 방향 상담", cta: "기획 상담 신청" },
  { id: "entrepreneur-publishing", number: "03", title: "기업·전문가·대표", target: "사업과 전문성을 책으로 브랜딩하고 싶은 신청자", materials: "전문 분야, 출간 목적, 독자 구상", outcome: "기업가 출판 및 퍼스널 브랜딩 상담", cta: "브랜딩 출판 상담" },
] as const;

export const manuscriptFields = brands.flatMap((brand) =>
  brand.categories.map((category) => ({
    category,
    subject: brand.manuscriptFit,
    reader: brand.description,
    brandName: brand.name,
    brandSlug: brand.slug,
    color: brand.color,
  })),
);

export const publishingProcess = [
  ["원고 또는 출간 기획 접수", "신청자와 원고의 기본 정보를 확인합니다."],
  ["내부 검토", "주제, 독자, 완성도와 브랜드 적합성을 종합적으로 살펴봅니다."],
  ["결과 및 상담 안내", "추가 협의가 필요한 제안에 개별 안내합니다."],
  ["출판 방향 협의", "원고와 출판 조건에 맞는 진행 방향을 논의합니다."],
  ["계약", "상호 협의가 완료된 경우 계약 절차를 진행합니다."],
  ["편집·교정·디자인", "책의 내용과 형식을 다듬는 제작 과정을 진행합니다."],
  ["제작·유통", "합의된 사양과 일정에 따라 제작과 유통을 준비합니다."],
  ["출간 및 홍보", "도서 성격과 협의 내용에 따라 출간과 홍보를 진행합니다."],
] as const;

export const materials = {
  required: ["이름·연락처·이메일", "원고 또는 기획 제목", "원고 분야와 진행 상태", "출간 목적", "예상 독자", "원고 또는 기획 소개", "개인정보 수집·이용 동의"],
  optional: ["희망 출판 브랜드", "저자 소개와 집필 경력", "현재 원고 분량과 예상 완성 시기", "홍보 가능한 채널", "홈페이지 또는 SNS 주소", "원고 파일과 출간기획서", "참고 도서와 기타 문의사항"],
} as const;

export const reviewCriteria = ["주제의 명확성", "예상 독자의 구체성", "원고의 완성도", "기존 도서와의 차별성", "저자의 전문성과 경험", "출판 브랜드와의 적합성", "독자에게 제공하는 가치", "출간 후 확장 가능성"] as const;

export const applicationPaths = [
  { state: "완성 원고 보유", type: "formal-review", route: "정식 출판 검토" },
  { state: "집필 중", type: "publishing-consultation", route: "원고 방향 및 출판 상담" },
  { state: "아이디어만 보유", type: "writing-coaching", route: "출간 기획 및 책쓰기 코칭" },
  { state: "기업·전문가 브랜딩 목적", type: "entrepreneur-publishing", route: "기업가 출판 상담" },
] as const;

export const faqs = [
  { question: "원고가 완성되지 않아도 상담할 수 있나요?", answer: "네. 주제와 예상 독자가 정리된 기획 단계라면 출간 기획 및 책쓰기 방향 상담을 신청할 수 있습니다." },
  { question: "어떤 분야의 원고를 받고 있나요?", answer: "이코노믹북스는 경제·경영·비즈니스·마케팅, 아마존북스는 에세이·어학·실용, 집사재는 소설·에세이·건강 분야를 중심으로 검토합니다." },
  { question: "투고 후 검토 과정은 어떻게 진행되나요?", answer: "접수 자료를 바탕으로 주제, 독자, 완성도와 브랜드 적합성을 종합 검토합니다. 회신 일정과 방식은 접수 운영 정책 확정 후 안내합니다." },
  { question: "출판이 확정되면 어떤 절차로 진행되나요?", answer: "출판 방향과 조건을 협의하고 계약이 완료되면 편집·교정·디자인, 제작·유통, 출간 단계로 진행됩니다. 세부 과정은 원고에 따라 달라질 수 있습니다." },
  { question: "원고 파일은 어떤 형식으로 제출해야 하나요?", answer: "파일 형식과 용량 기준은 정식 접수 채널 연결 시 안내합니다. 현재 홈페이지에서는 파일이 업로드되거나 저장되지 않습니다." },
  { question: "공동출판이나 자비출판도 가능한가요?", answer: "출판 방식은 원고와 출간 목적에 따라 달라질 수 있어 상담 과정에서 확인 후 안내합니다." },
  { question: "출판 비용과 인세는 어떻게 결정되나요?", answer: "비용과 인세를 포함한 출판 조건은 원고와 출판 방식에 따라 달라지며, 검토와 상담 과정에서 개별 안내합니다." },
  { question: "제출한 원고와 개인정보는 어떻게 관리되나요?", answer: "정식 접수 운영 전 개인정보 처리 기준과 보유 기간을 확정해 안내할 예정입니다. 현재 입력 내용은 전송되거나 저장되지 않습니다." },
  { question: "출간 후 홍보도 지원하나요?", answer: "홍보 범위와 방식은 도서의 성격과 출판 조건에 따라 달라지며 출판 방향 협의 과정에서 안내합니다." },
  { question: "투고한 원고는 반환되나요?", answer: "전자 파일의 보관·삭제 및 반환 정책은 정식 접수 채널과 운영 기준이 확정된 뒤 안내합니다." },
] as const;

export const legalNotices = [
  "접수 자료는 원고 검토와 출판 상담 목적으로만 사용합니다.",
  "제출자는 원고에 대한 정당한 권리를 보유해야 하며, 타인의 저작권을 침해한 원고는 접수 대상에서 제외될 수 있습니다.",
  "계약 전 원고 제출 자체가 출판 계약이나 출간을 의미하지 않습니다.",
  "파일에 주민등록번호, 계좌번호 등 검토에 불필요한 민감정보를 포함하지 마세요.",
] as const;
