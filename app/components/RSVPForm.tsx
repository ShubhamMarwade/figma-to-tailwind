"use client";

import { submitRSVP } from "@/app/actions/rsvp";
import { useState } from "react";

export default function RSVPForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    try {
      const res = await submitRSVP(email);

      if (res.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      {/* Container for Input + Button */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 w-full max-w-[857px]">
        {/* EMAIL INPUT GROUP */}
        <div className="relative w-full sm:w-[606px] h-[81px] rounded-[8px] bg-[#E7E7E733] border border-[#0000004A] flex items-center">
          <img
            src="/images/Vector.png"
            alt="email icon"
            className="ml-[clamp(16px,2.4%,24px)] w-[clamp(24px,3.3%,33px)] h-auto"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Enter your work email to confirm your attendance"
            className="ml-[clamp(12px,2.3%,23px)] w-full pr-4 bg-transparent outline-none text-[clamp(16px,2vw,20px)] font-[400] [font-family:var(--font-satoshi)] text-black placeholder:text-[#00000066]"
          />
        </div>

        {/* RSVP BUTTON */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full sm:w-[251px] sm:ml-[-25px] h-[81px] rounded-[8px] bg-[linear-gradient(90deg,rgba(245,171,64,0.9)_0%,#F5AB40_100%)] flex items-center justify-center cursor-pointer hover:scale-[1.02] transition-transform duration-200 disabled:opacity-60 disabled:cursor-not-allowed z-10"
        >
          <span className="text-[clamp(20px,2.9vw,29px)] font-[700] [font-family:var(--font-satoshi)] text-white leading-none">
            {status === "loading" ? "Submitting..." : "RSVP Now"}
          </span>
        </button>
      </div>

      {/* OPTIONAL STATUS MESSAGE */}
      {status === "success" && (
        <p className="absolute top-[95px] left-0 text-green-600 text-[clamp(14px,1.5vw,16px)] font-[500]">
          ✅ RSVP confirmed!
        </p>
      )}

      {status === "error" && (
        <p className="absolute top-[95px] left-0 text-red-600 text-[clamp(14px,1.5vw,16px)] font-[500]">
          ❌ Something went wrong. Try again.
        </p>
      )}
    </form>
  );
}
