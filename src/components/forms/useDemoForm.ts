"use client";

import { useState } from "react";

export type FormErrors = Record<string, string>;

const requiredFields: Record<string, string> = {
  name: "이름",
  phone: "연락처",
  email: "이메일",
  workingTitle: "원고 또는 기획 제목",
  category: "원고 분야",
  progress: "원고 진행 상태",
  purpose: "출간 목적",
  audience: "예상 독자",
  description: "원고 또는 기획 소개",
  privacy: "개인정보 수집·이용 동의",
};

function validateSubmission(form: HTMLFormElement): FormErrors {
  const data = new FormData(form);
  const errors: FormErrors = {};
  Object.entries(requiredFields).forEach(([name, label]) => {
    const value = data.get(name);
    if (!value || (typeof value === "string" && !value.trim())) errors[name] = `${label} 항목을 확인해 주세요.`;
  });
  const email = String(data.get("email") ?? "");
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = "올바른 이메일 주소를 입력해 주세요.";
  return errors;
}

export function useDemoSubmission() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [reviewed, setReviewed] = useState(false);
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validateSubmission(form);
    setErrors(nextErrors);
    setReviewed(Object.keys(nextErrors).length === 0);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
    }
  };
  const clearError = (name: string) => setErrors((current) => {
    if (!current[name]) return current;
    const next = { ...current };
    delete next[name];
    return next;
  });
  const reset = () => { setReviewed(false); setErrors({}); };
  return { errors, reviewed, submit, clearError, reset };
}
