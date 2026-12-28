"use client";

import { useSearchParams } from "next/navigation";
import QuoteForm from "../home/QuoteForm";

// "Book a Meeting" buttons open /quote?for=meeting, which starts on the meeting choice.
export default function QuotePageForm() {
  const meeting = useSearchParams().get("for") === "meeting";
  return <QuoteForm key={String(meeting)} full startWithMeeting={meeting} />;
}
