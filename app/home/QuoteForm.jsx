"use client";

import { useState } from "react";

const needs = [
  "Product ad",
  "Product demo",
  "App or SaaS video",
  "Real estate video",
  "Franchise video",
  "Pitch video",
  "Business explainer",
  "Animation or motion graphics",
  "Not sure yet",
];

const label = "flex flex-col gap-2 text-base font-semibold";
const field =
  "w-full rounded-xl border border-neutral-500 bg-white px-4 text-[17px] font-normal text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950";

const budgets = [
  "Not sure yet",
  "Under ₹1 Lakh",
  "₹1 Lakh – ₹3 Lakhs",
  "₹3 Lakhs – ₹5 Lakhs",
  "₹5 Lakhs – ₹10 Lakhs",
  "₹10 Lakhs+",
];

/* The short form is on the home page.
   "full" adds the meeting choice and the budget, for the Quote page. */
export default function QuoteForm({ full = false, startWithMeeting = false }) {
  const [meeting, setMeeting] = useState(startWithMeeting);
  const [state, setState] = useState("ready");
  const [problem, setProblem] = useState("");

  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setState("sending");
    setProblem("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setProblem(response.status === 400 ? result.message : "");
        setState("failed");
        return;
      }
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <form
      onSubmit={send}
      className="flex min-w-0 flex-col gap-[22px] rounded-3xl bg-white p-6 text-neutral-950 sm:p-10"
    >
      {full && (
        <fieldset>
          <legend className="text-base font-semibold">What would you like?</legend>
          <div className="mt-2 grid grid-cols-2 gap-1 rounded-2xl bg-neutral-200 p-1">
            {[
              ["A quote", false],
              ["A meeting", true],
            ].map(([name, value]) => (
              <label
                key={name}
                className="flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl text-[17px] font-semibold relative has-checked:bg-neutral-950 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-neutral-950"
              >
                <input
                  type="radio"
                  name="request"
                  value={name}
                  checked={meeting === value}
                  onChange={() => setMeeting(value)}
                  className="sr-only"
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="grid gap-x-4 gap-y-[22px] sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" type="text" required maxLength={100} autoComplete="name" className={`${field} h-[54px]`} />
        </label>
        <label className={label}>
          Phone or email
          <input name="contact" type="text" required maxLength={150} autoComplete="email" className={`${field} h-[54px]`} />
        </label>
      </div>
      {full && meeting && (
        <label className={label}>
          Best day and time, with your city
          <input name="meetingTime" type="text" required maxLength={150} placeholder="Tuesday, 4 pm, Dubai" className={`${field} h-[54px] placeholder:text-neutral-500`} />
        </label>
      )}
      <label className={label}>
        What do you need?
        <select name="projectType" className={`${field} h-[54px]`}>
          {needs.map((need) => (
            <option key={need}>{need}</option>
          ))}
        </select>
      </label>
      {full && !meeting && (
        <label className={label}>
          Your budget
          <select name="budget" className={`${field} h-[54px]`}>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>
      )}
      <label className={label}>
        About your product
        <textarea name="message" required rows={3} maxLength={3000} className={`${field} py-3.5 leading-normal`} />
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className="min-h-[58px] cursor-pointer rounded-full bg-neutral-950 px-7 text-[17px]! font-semibold! text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 disabled:cursor-wait disabled:bg-neutral-600"
      >
        {state === "sending" ? "Sending…" : full && meeting ? "Request a Meeting" : "Get My Free Quote"}
      </button>
      <p role="status" className="text-[17px] leading-normal empty:hidden">
        {state === "sent" && (full && meeting
            ? "Thank you. We’ve got your request and will reply to confirm the time."
            : "Thank you. We’ve got your message and will reply with an idea and a quote.")}
        {state === "failed" &&
          (problem || "Your message wasn’t sent. Please try again, or call or WhatsApp +91 63010 22795.")}
      </p>
    </form>
  );
}
