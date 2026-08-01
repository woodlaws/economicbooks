"use client";

import Link from "next/link";
import { useDemoSubmission } from "./useDemoForm";
import { applicationPaths, submissionSettings } from "@/data/submission";

function ErrorMessage({ id, message }: { id: string; message?: string }) {
  return message ? <span id={id} className="field-error" role="alert">{message}</span> : null;
}

export function SubmissionForm({ defaultBrand = "", defaultType = "" }: { defaultBrand?: string; defaultType?: string }) {
  const { errors, reviewed, submit, clearError, reset } = useDemoSubmission();
  const fieldProps = (name: string) => ({ "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined, onInput: () => clearError(name) });

  if (reviewed) return <div className="form-connection-pending" role="status" tabIndex={-1}>
    <span className="eyebrow">CHANNEL NOT CONNECTED</span>
    <strong>필수 항목 확인이 완료되었습니다.</strong>
    <p>현재는 접수 채널 연결 전으로 입력 내용은 전송되거나 저장되지 않았습니다. 온라인 접수가 시작되면 이 영역에서 공식 접수처를 안내합니다.</p>
    <button type="button" className="button button-outline" onClick={reset}>내용 다시 확인하기</button>
  </div>;

  return <form className="editorial-form submission-form" onSubmit={submit} noValidate>
    <fieldset className="form-fieldset">
      <legend>신청 목적</legend>
      <div className="form-grid">
        <label>상담 유형 <b>필수</b><select name="purpose" defaultValue={defaultType} onChange={() => clearError("purpose")} aria-invalid={Boolean(errors.purpose)} aria-describedby={errors.purpose ? "purpose-error" : undefined}><option value="" disabled>현재 상태를 선택해 주세요</option>{applicationPaths.map((path) => <option value={path.type} key={path.type}>{path.route}</option>)}</select><ErrorMessage id="purpose-error" message={errors.purpose} /></label>
        <label>희망 출판 브랜드 <span className="optional">선택</span><select name="brand" defaultValue={defaultBrand}><option value="">상담 후 결정</option><option value="이코노믹북스">이코노믹북스</option><option value="아마존북스">아마존북스</option><option value="집사재">집사재</option></select></label>
      </div>
    </fieldset>
    <fieldset className="form-fieldset">
      <legend>신청자 정보</legend>
      <div className="form-grid">
        <label>이름 <b>필수</b><input name="name" autoComplete="name" {...fieldProps("name")} /><ErrorMessage id="name-error" message={errors.name} /></label>
        <label>연락처 <b>필수</b><input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="예: 010-0000-0000" {...fieldProps("phone")} /><ErrorMessage id="phone-error" message={errors.phone} /></label>
        <label>이메일 <b>필수</b><input name="email" type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" {...fieldProps("email")} /><ErrorMessage id="email-error" message={errors.email} /></label>
        <label>홈페이지 또는 SNS 주소 <span className="optional">선택</span><input name="websiteUrl" type="url" inputMode="url" placeholder="https://" /></label>
      </div>
    </fieldset>
    <fieldset className="form-fieldset">
      <legend>원고·기획 정보</legend>
      <div className="form-grid">
        <label>원고 또는 기획 제목 <b>필수</b><input name="workingTitle" placeholder="가제도 괜찮습니다" {...fieldProps("workingTitle")} /><ErrorMessage id="workingTitle-error" message={errors.workingTitle} /></label>
        <label>원고 분야 <b>필수</b><select name="category" defaultValue="" onChange={() => clearError("category")} aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? "category-error" : undefined}><option value="" disabled>선택해 주세요</option><option>경제·경영</option><option>비즈니스·마케팅</option><option>에세이</option><option>어학</option><option>실용</option><option>소설</option><option>건강</option><option>기타·상담 필요</option></select><ErrorMessage id="category-error" message={errors.category} /></label>
        <label>원고 진행 상태 <b>필수</b><select name="progress" defaultValue="" onChange={() => clearError("progress")} aria-invalid={Boolean(errors.progress)} aria-describedby={errors.progress ? "progress-error" : undefined}><option value="" disabled>선택해 주세요</option><option>아이디어 단계</option><option>기획·목차 작성</option><option>집필 중</option><option>상당 부분 집필</option><option>완성 원고</option></select><ErrorMessage id="progress-error" message={errors.progress} /></label>
        <label>현재 원고 분량 <span className="optional">선택</span><input name="manuscriptLength" placeholder="예: A4 120매 / 8만 자" /></label>
        <label>예상 독자 <b>필수</b><input name="audience" placeholder="이 책이 필요한 독자를 적어 주세요" {...fieldProps("audience")} /><ErrorMessage id="audience-error" message={errors.audience} /></label>
        <label>예상 완성 시기 <span className="optional">선택</span><input name="completionDate" placeholder="예: 2027년 상반기" /></label>
        <label className="full">원고 또는 기획 소개 <b>필수</b><textarea name="description" rows={6} placeholder="기획 의도, 핵심 내용, 독자에게 줄 가치와 차별점을 적어 주세요" {...fieldProps("description")} /><ErrorMessage id="description-error" message={errors.description} /></label>
        <label className="full">저자 소개 <span className="optional">선택</span><textarea name="authorBio" rows={4} placeholder="집필 분야와 관련된 경험을 중심으로 적어 주세요" /></label>
        <label>집필·출간 경력 <span className="optional">선택</span><input name="writingExperience" placeholder="관련 활동 또는 출간 도서" /></label>
        <label>홍보 가능한 채널 <span className="optional">선택</span><input name="promotionChannels" placeholder="강의, 뉴스레터, SNS 등" /></label>
        <label className="full">참고 도서 <span className="optional">선택</span><input name="referenceBooks" placeholder="비슷한 독자를 가진 도서나 참고한 책" /></label>
        <label className="full">기타 문의사항 <span className="optional">선택</span><textarea name="questions" rows={4} placeholder="상담에서 확인하고 싶은 내용을 적어 주세요" /></label>
      </div>
    </fieldset>
    <fieldset className="form-fieldset file-panel" disabled>
      <legend>파일 제출 <span className="optional">접수 채널 연결 후 사용</span></legend>
      <p>보안 검증 없이 파일을 저장하지 않도록 현재 파일 선택은 비활성화되어 있습니다. 정식 접수 채널에서 원고 파일과 출간기획서를 각각 받을 수 있게 연결할 예정입니다.</p>
      <div className="form-grid"><label>원고 파일<input name="manuscriptFile" type="file" /></label><label>출간기획서<input name="proposalFile" type="file" /></label></div>
    </fieldset>
    <label className="check-row"><input name="privacy" type="checkbox" onChange={() => clearError("privacy")} aria-invalid={Boolean(errors.privacy)} aria-describedby={errors.privacy ? "privacy-error" : undefined} /> <span><Link href={submissionSettings.privacyPath}>개인정보 처리 안내</Link>를 확인했습니다. <b>필수</b></span></label>
    <ErrorMessage id="privacy-error" message={errors.privacy} />
    <div className="demo-form-note"><strong>온라인 접수 준비 중</strong><p>버튼을 누르면 필수 입력만 확인하며, 내용과 파일은 전송·저장되지 않습니다.</p></div>
    <button type="submit" className="button button-dark form-submit">입력 내용 확인</button>
  </form>;
}
