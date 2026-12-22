"use client";
import { useCurrentMinute } from "@/lib/hooks";

const regions = [
  { label: "India", zone: "Asia/Kolkata", home: true },
  { label: "UAE", zone: "Asia/Dubai" },
  { label: "Europe", zone: "Europe/Berlin" },
  { label: "UK", zone: "Europe/London" },
  { label: "US East", zone: "America/New_York" },
];
const START = 9;
const LENGTH = 9;
const percent = (hours: number) => `${(hours / 24) * 100}%`;

/** Local time now, and where 9:00 falls on a UTC day (daylight saving included). */
function readZone(zone: string, now: Date) {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
  const [hours, minutes] = time.split(":").map(Number);
  let offset = hours + minutes / 60 - (now.getUTCHours() + now.getUTCMinutes() / 60);
  if (offset > 14) offset -= 24;
  if (offset < -12) offset += 24;
  return { time, start: (START - offset + 24) % 24 };
}

export function WorkingHours() {
  const minute = useCurrentMinute();
  const now = minute === null ? null : new Date(minute * 60_000);

  return (
    <div className="hours-card" data-reveal>
      <h3>Your working day and ours</h3>
      <p>
        When our hours overlap, we talk live. When they don’t, written and recorded updates keep the work
        moving.
      </p>
      <div className="hours-rows">
        {regions.map(({ label, zone, home }) => {
          const local = now && readZone(zone, now);
          return (
            <div className={`hours-row ${home ? "is-home" : ""}`} key={zone}>
              <span>{label}</span>
              <div>
                {local && (
                  <>
                    <i style={{ left: percent(local.start), width: percent(LENGTH) }} />
                    <u style={{ left: percent(now.getUTCHours() + now.getUTCMinutes() / 60) }} />
                  </>
                )}
              </div>
              <span>{local?.time ?? "--:--"}</span>
            </div>
          );
        })}
      </div>
      <div className="hours-axis" aria-hidden>
        <span>UTC</span>
        <div>
          <span>0</span>
          <span>6</span>
          <span>12</span>
          <span>18</span>
          <span>24</span>
        </div>
        <span></span>
      </div>
      <p className="note">
        Bars show 9:00 to 18:00 local time. These are regions we can work with, not office locations.
      </p>
    </div>
  );
}
