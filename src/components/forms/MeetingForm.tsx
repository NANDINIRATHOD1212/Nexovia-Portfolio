"use client";
import { useState } from "react";
import { Field, Honeypot, PrivacyNote, SubmitButton } from "@/components/forms/fields";
import { FormResult } from "@/components/forms/FormResult";
import { useEnquiryForm } from "@/components/forms/useEnquiryForm";
import { useMounted } from "@/lib/hooks";

const HOURS = [9, 10, 11, 12, 14, 15, 16, 17, 18, 19];
const format = (options: Intl.DateTimeFormatOptions, date: Date, locale?: string) =>
  new Intl.DateTimeFormat(locale, options).format(date);

/** The next ten weekdays, without 25 December and 1 January. */
function upcomingDays() {
  const today = new Date();
  const days: Date[] = [];
  for (let offset = 1; days.length < 10; offset++) {
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    const isHoliday = ["25/12", "1/1"].includes(`${day.getDate()}/${day.getMonth() + 1}`);
    if (day.getDay() % 6 && !isHoliday) days.push(day);
  }
  return days;
}

/** Dates depend on the visitor's clock, so the form renders in the browser only. */
export function MeetingForm() {
  return useMounted() ? <MeetingFormFields /> : <p className="p-8 text-center">Loading…</p>;
}

function MeetingFormFields() {
  const { errors, status, values, message, reset, formProps } = useEnquiryForm("meeting");
  const [days] = useState(upcomingDays);
  const [day, setDay] = useState(0);
  const [hour, setHour] = useState<number | null>(null);
  const zone = (Intl.DateTimeFormat().resolvedOptions().timeZone || "local time")
    .replace(/_/g, " ")
    .replace("Calcutta", "Kolkata");
  const clock = (value: number) =>
    format({ hour: "numeric", minute: "2-digit" }, new Date(2026, 0, 1, value));
  const time =
    hour === null
      ? ""
      : `${format({ weekday: "long", day: "numeric", month: "long" }, days[day], "en-GB")}, ${clock(hour)} (${zone})`;

  return (
    <>
      <form {...formProps}>
        <div className="field">
          <span className="field-label" id="day-label">
            Day
          </span>
          <div className="day-picker" role="radiogroup" aria-labelledby="day-label">
            {days.map((date, index) => (
              <label key={date.toISOString()}>
                <input type="radio" name="dayChoice" checked={day === index} onChange={() => setDay(index)} />
                <span>
                  <small>{format({ weekday: "short" }, date, "en-GB")}</small>
                  {format({ day: "numeric", month: "short" }, date, "en-GB")}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div className={`field mt-3.5 ${errors.time && !time ? "has-error" : ""}`}>
          <span className="field-label" id="time-label">
            Time <small className="note">in your time zone ({zone})</small>
          </span>
          <div className="time-picker" role="radiogroup" aria-labelledby="time-label">
            {HOURS.map((value) => (
              <label key={value}>
                <input
                  type="radio"
                  name="hourChoice"
                  checked={hour === value}
                  onChange={() => setHour(value)}
                />
                <span>{clock(value)}</span>
              </label>
            ))}
          </div>
          <input type="hidden" name="time" value={time} />
          {errors.time && !time && (
            <p className="field-error" role="alert">
              {errors.time}
            </p>
          )}
        </div>
        <div className="form-grid mt-5">
          <Field kind="meeting" name="name" label="Full name" autoComplete="name" error={errors.name} />
          <Field
            kind="meeting"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            error={errors.email}
          />
        </div>
        <Honeypot />
        <SubmitButton sending={status === "sending"}>Request this time</SubmitButton>
        <PrivacyNote>
          We will confirm the time by email. We use these details only to arrange the meeting.
        </PrivacyNote>
      </form>
      {(status === "sent" || status === "failed") && (
        <FormResult
          sent={status === "sent"}
          title="We have your request."
          text={`You suggested ${values.time}. The time is confirmed when we reply by email.`}
          message={message}
          againLabel="Suggest another time"
          onReset={reset}
        />
      )}
    </>
  );
}
