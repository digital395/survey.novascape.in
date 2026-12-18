"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import {
  getBranch,
  MAX_COMMENT_LENGTH,
  MAX_REASONS,
  PROJECT_NAME,
  RATINGS,
  type Rating,
  type SurveyPayload,
} from "@/lib/survey";

const choiceClass =
  "mb-[9px] flex cursor-pointer items-start gap-[11px] rounded-[11px] border border-[#e6e3de] px-3.5 py-3 has-[:checked]:border-[#f7ac80] has-[:checked]:bg-[#fff4ec] focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-[#a94409]";

const inputClass = "mt-0.5 h-[19px] w-[19px] shrink-0 accent-[#f36b21]";

export default function FeedbackForm() {
  const [rating, setRating] = useState<Rating | "">("");
  const [reasons, setReasons] = useState<string[]>([]);
  const [nextStep, setNextStep] = useState("");
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const branch = rating ? getBranch(rating) : null;
  const [fieldError, setFieldError] = useState<
    "name" | "phone" | "rating" | "nextStep" | ""
  >("");
  function selectRating(value: Rating) {
    setRating(value);
    setReasons([]);
    setNextStep("");
    setComments("");
    setError("");
  }

  function toggleReason(value: string) {
    setReasons((current) => {
      if (current.includes(value)) return current.filter((r) => r !== value);
      return current.length < MAX_REASONS ? [...current, value] : current;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    setFieldError("");
    setError("");

    // Validate Name
    if (!name.trim()) {
      setFieldError("name");

      setTimeout(() => {
        document.getElementById("name")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        document.getElementById("name")?.focus();
      }, 0);

      return;
    }

    // Validate Phone
    if (!phone.trim() || phone.length !== 10) {
      setFieldError("phone");

      setTimeout(() => {
        document.getElementById("phone")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        document.getElementById("phone")?.focus();
      }, 0);

      return;
    }

    // Validate Rating
    if (!rating) {
      setFieldError("rating");

      setTimeout(() => {
        document.getElementById("rating-section")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 0);

      return;
    }

    // Validate Next Step
    if (!nextStep) {
      setFieldError("nextStep");

      setTimeout(() => {
        document.getElementById("next-step-section")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 0);

      return;
    }

    const payload: SurveyPayload = {
      project: PROJECT_NAME,
      name: name.trim(),
      phone: phone.trim(),
      overall_experience: rating,
      reasons,
      next_step: nextStep,
      comments: comments.trim(),
      submitted_at: new Date().toISOString(),
    };

    setSubmitting(true);

    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setSubmitted(true);
    } catch {
      setError(
        "Your feedback was not sent. Please try again or contact our team.",
      );
    } finally {
      setSubmitting(false);
    }
  }
  function reset() {
    selectRating("Excellent");
    setRating("");
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-base leading-normal text-[#171717]">
      <div className="h-1.5 bg-[#f36b21]" />
      <main className="mx-auto mb-7 mt-3.25 max-w-172.5 px-2.5 min-[441px]:mb-12.5 min-[441px]:mt-8 min-[441px]:px-4">
        <div className="rounded-[17px] border border-[#e8e5df] bg-white p-[clamp(22px,5vw,42px)] shadow-[0_14px_42px_#211a140a] min-[441px]:rounded-[22px]">
          <div className="mb-6.75 flex min-h-20.5 items-center justify-center gap-3.25 border-b border-[#e8e5df] pb-4.5 min-[441px]:min-h-25 min-[441px]:gap-[clamp(13px,3vw,28px)] min-[441px]:pb-6">
            <Image
              src="/novascape.png"
              alt="Novascape Realty Ventures LLP logo"
              width={270}
              height={162}
              priority
              className="h-auto max-h-22 w-[34%] min-w-0 object-contain min-[441px]:max-h-27.5 min-[441px]:w-[clamp(110px,28vw,177px)]"
            />
            <span
              aria-hidden="true"
              className="h-13.75 w-px shrink-0 bg-[#e9e4df] min-[441px]:h-18"
            />
            <Image
              src="/uptown.png"
              alt="Uptown by Novascape logo"
              width={550}
              height={286}
              priority
              className="h-auto max-h-24 w-[49%] min-w-0 object-contain min-[441px]:max-h-29.25 min-[441px]:w-[clamp(150px,39vw,234px)]"
            />
          </div>

          {submitted ? (
            <div aria-live="polite" className="px-1 py-9 text-center">
              <div className="text-[52px] text-[#16824d]">✓</div>
              <h2 className="my-2 text-[28px] font-bold">
                Thank you for your feedback!
              </h2>
              <p>
                Your response has been submitted. Thank you for helping us
                improve.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-5 cursor-pointer text-[#a7420a] underline"
              >
                Start a new response
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-2.5 text-xs font-extrabold uppercase tracking-[.15em] text-[#f36b21]">
                Your experience matters
              </div>
              <h1 className="mb-3 text-[clamp(28px,5vw,39px)] font-bold leading-[1.14] tracking-[-.04em]">
                Thank you for visiting Uptown.
              </h1>
              <p className="mb-6.5 max-w-132.5 text-[#606060]">
                Your feedback helps us create a better experience, from your
                first conversation to your next steps toward a home.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6.5 grid gap-4 min-[441px]:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.75 block font-semibold"
                    >
                      Name <span className="text-[#a94409]">*</span>
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        const value = e.target.value.replace(
                          /[^a-zA-Z\s]/g,
                          "",
                        );
                        setName(value);
                        setFieldError("");
                      }}
                      required
                      autoComplete="name"
                      placeholder="Enter your name"
                      maxLength={50}
                      pattern="[A-Za-z\s]+"
                      aria-invalid={fieldError === "name"}
                      className={`block w-full rounded-[11px] border p-3.25 focus:outline focus:outline-[#ffccad] ${
                        fieldError === "name"
                          ? "border-red-500"
                          : "border-[#cfcfcf]"
                      }`}
                    />

                    {fieldError === "name" && (
                      <p className="mt-1.5 text-sm font-semibold text-red-600">
                        Please fill in your name.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.75 block font-semibold"
                    >
                      Phone number <span className="text-[#a94409]">*</span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                        setPhone(value);
                        setFieldError("");
                      }}
                      required
                      autoComplete="tel"
                      inputMode="numeric"
                      maxLength={10}
                      minLength={10}
                      pattern="[0-9]{10}"
                      placeholder="Enter 10-digit phone number"
                      aria-invalid={fieldError === "phone"}
                      className={`block w-full rounded-[11px] border p-3.25 focus:outline focus:outline-[#ffccad] ${
                        fieldError === "phone"
                          ? "border-red-500"
                          : "border-[#cfcfcf]"
                      }`}
                    />

                    {fieldError === "phone" && (
                      <p className="mt-1.5 text-sm font-semibold text-red-600">
                        Please enter your 10-digit phone number.
                      </p>
                    )}
                  </div>
                </div>
                <fieldset id="rating-section">
                  {" "}
                  <legend className="mb-3.5 text-lg font-bold leading-snug">
                    Based on your recent visit to Uptown by Novascape, how would
                    you rate your overall experience?
                  </legend>
                  {fieldError === "rating" && (
                    <p className="mb-3 text-sm font-semibold text-red-600">
                      Please select your overall experience.
                    </p>
                  )}
                  <div className="grid gap-2.5">
                    {RATINGS.map(({ value, className }) => {
                      const selected = rating === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => selectRating(value)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-3.25 text-left font-bold transition hover:-translate-y-px focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-[#a94409] min-[441px]:px-4.25 min-[441px]:py-3.75 ${className} ${
                            selected
                              ? "outline outline-offset-2 outline-[#222]"
                              : ""
                          }`}
                        >
                          {value}
                          <span aria-hidden="true">{selected ? "✓" : "○"}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {branch && (
                  <div
                    aria-live="polite"
                    className="mt-6.75 border-t border-[#e8e5df] pt-6.25"
                  >
                    <div className="mb-4.5 rounded-lg border-l-4 border-[#f36b21] bg-[#fff5ef] px-3.75 py-3.5">
                      {branch.message}
                    </div>

                    <fieldset
                      id="next-step-section"
                      className="mt-6.75 border-t border-[#e8e5df] pt-6.25"
                    >
                      {" "}
                      <legend className="mb-3.5 text-lg font-bold leading-snug">
                        {branch.title}
                      </legend>
                      {fieldError === "nextStep" && (
                        <p className="mb-3 text-sm font-semibold text-red-600">
                          Please select what you would like to do next.
                        </p>
                      )}
                      <p className="mb-3.75 text-[13px] text-[#666]">
                        Select up to two options. This question is optional.
                      </p>
                      {branch.reasons.map((reason) => (
                        <label key={reason} className={choiceClass}>
                          <input
                            type="checkbox"
                            name="reason"
                            value={reason}
                            checked={reasons.includes(reason)}
                            onChange={() => toggleReason(reason)}
                            className={inputClass}
                          />
                          <span>{reason}</span>
                        </label>
                      ))}
                    </fieldset>

                    <fieldset className="mt-6.75 border-t border-[#e8e5df] pt-6.25">
                      <legend className="float-left mb-3.5 w-full text-lg font-bold leading-snug">
                        {branch.nextTitle}
                      </legend>
                      <div className="clear-both">
                        {branch.nextSteps.map((step) => (
                          <label key={step} className={choiceClass}>
                            <input
                              type="radio"
                              name="next_step"
                              value={step}
                              checked={nextStep === step}
                              onChange={() => setNextStep(step)}
                              className={inputClass}
                            />
                            <span>{step}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <label
                      htmlFor="comments"
                      className="mb-1.75 mt-4 block font-semibold"
                    >
                      Anything else you&apos;d like to share? (Optional)
                    </label>
                    <textarea
                      id="comments"
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      maxLength={MAX_COMMENT_LENGTH}
                      placeholder="Your suggestions or comments..."
                      className="block min-h-22 w-full resize-y rounded-[11px] border border-[#cfcfcf] p-3.25 focus:outline focus:outline-[#ffccad]"
                    />
                    <p className="mt-4 text-[13px] text-[#666]">
                      Please avoid sharing sensitive personal information in
                      this form.
                    </p>

                    <button
                      type="submit"
                      disabled={!nextStep || submitting}
                      className="mt-6 w-full cursor-pointer rounded-[11px] bg-[#f36b21] p-3.75 font-bold text-[#111] focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-[#a94409] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {submitting ? "Submitting..." : "Submit feedback"}
                    </button>
                    {error && (
                      <p
                        role="alert"
                        className="mt-3 font-semibold text-[#a31616]"
                      >
                        {error}
                      </p>
                    )}
                  </div>
                )}
              </form>
              <p className="mt-3.75 text-xs text-[#6f6f6f]">
                Customer feedback is voluntary.
              </p>
            </div>
          )}
        </div>
        <div className="mt-4.75 text-center text-xs text-[#777]">
          Uptown by Novascape · Designed around the way you live
        </div>
      </main>
    </div>
  );
}
