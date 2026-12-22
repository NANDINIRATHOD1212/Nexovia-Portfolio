"use client";
import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

export default function CalEmbed({ calLink }: { calLink: string }) {
  useEffect(() => {
    void getCalApi().then((cal) =>
      cal("ui", {
        theme: "light",
        layout: "month_view",
        cssVarsPerTheme: { light: { "cal-brand": "#1F4FE0" }, dark: { "cal-brand": "#9DBBFF" } },
      }),
    );
  }, []);

  return (
    <div className="p-3 sm:p-5">
      <Cal
        calLink={calLink}
        config={{ layout: "month_view", theme: "light" }}
        style={{ width: "100%", minHeight: 420 }}
      />
      <p className="note px-3 pb-2">
        Calendar not loading?{" "}
        <a className="underline" href={`https://cal.com/${calLink}`} target="_blank" rel="noopener">
          Open it on Cal.com
        </a>
        .
      </p>
    </div>
  );
}
