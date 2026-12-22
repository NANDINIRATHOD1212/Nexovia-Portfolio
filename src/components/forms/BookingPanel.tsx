"use client";
import dynamic from "next/dynamic";
import { MeetingForm } from "@/components/forms/MeetingForm";

const calLink = process.env.NEXT_PUBLIC_CAL_LINK;

// Loaded only when someone opens the booking screen, so it never slows down the rest of the site
const CalEmbed = dynamic(() => import("@/components/forms/CalEmbed"), {
  ssr: false,
  loading: () => <p className="p-8 text-center">Loading available times…</p>,
});

/** Live Cal.com calendar when it is configured, otherwise a request form that emails the team. */
export function BookingPanel() {
  return calLink ? <CalEmbed calLink={calLink} /> : <MeetingForm />;
}
