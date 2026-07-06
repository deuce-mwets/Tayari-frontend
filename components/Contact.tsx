"use client";

import { useState, FormEvent } from "react";
import { submitContactForm } from "@/lib/api";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fullName = (form.elements.namedItem("fullName") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    setStatus("sending");
    try {
      await submitContactForm({ fullName, phone, email, message });
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error("[contact] submission failed:", err);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-cloud">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-14">
        <div className="bg-purple-deep text-white rounded-[20px] p-10 reveal">
          <div className="eyebrow text-lilac">GET IN TOUCH</div>
          <h3 className="text-[22px] font-display font-semibold mt-2 mb-2">
            Talk to a loan officer today
          </h3>
          <p className="text-white/70 text-[14.5px]">
            Visit a branch, call, or apply online — whichever is fastest for
            you.
          </p>

          <div className="flex gap-3.5 mt-5.5 mt-[22px] items-start">
            <div className="w-[38px] h-[38px] rounded-[10px] bg-gold/15 text-gold flex items-center justify-center flex-shrink-0">
              ☎
            </div>
            <div className="text-sm text-white/85 leading-relaxed">
              +256 700 000 000
              <br />
              +256 772 000 000
            </div>
          </div>
          <div className="flex gap-3.5 mt-5.5 mt-[22px] items-start">
            <div className="w-[38px] h-[38px] rounded-[10px] bg-gold/15 text-gold flex items-center justify-center flex-shrink-0">
              ✉
            </div>
            <div className="text-sm text-white/85 leading-relaxed">
              info@tayarirides.co.ug
            </div>
          </div>
          <div className="flex gap-3.5 mt-5.5 mt-[22px] items-start">
            <div className="w-[38px] h-[38px] rounded-[10px] bg-gold/15 text-gold flex items-center justify-center flex-shrink-0">
              📍
            </div>
            <div className="text-sm text-white/85 leading-relaxed">
              Plot 14, Nakivubo Road
              <br />
              Kampala, Uganda
            </div>
          </div>

          <a
            href="https://wa.me/256700000000"
            target="_blank"
            rel="noreferrer"
            className="btn w-full justify-center mt-7 bg-[#25D366] text-white"
          >
            💬 Chat on WhatsApp
          </a>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 reveal">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-semibold mb-1.5 block">
                Full Name
              </label>
              <input
                name="fullName"
                required
                placeholder="Jane Nakintu"
                className="w-full px-3.5 py-3 rounded-[10px] border-[1.5px] border-[--line] bg-cloud focus:outline focus:outline-2 focus:outline-purple focus:border-transparent"
              />
            </div>
            <div>
              <label className="text-[13px] font-semibold mb-1.5 block">
                Phone Number
              </label>
              <input
                name="phone"
                required
                placeholder="0700 000 000"
                className="w-full px-3.5 py-3 rounded-[10px] border-[1.5px] border-[--line] bg-cloud focus:outline focus:outline-2 focus:outline-purple focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="text-[13px] font-semibold mb-1.5 block">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              className="w-full px-3.5 py-3 rounded-[10px] border-[1.5px] border-[--line] bg-cloud focus:outline focus:outline-2 focus:outline-purple focus:border-transparent"
            />
          </div>
          <div>
            <label className="text-[13px] font-semibold mb-1.5 block">
              Message
            </label>
            <textarea
              name="message"
              placeholder="Tell us which motorcycle you're interested in..."
              className="w-full min-h-[110px] px-3.5 py-3 rounded-[10px] border-[1.5px] border-[--line] bg-cloud focus:outline focus:outline-2 focus:outline-purple focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn btn-gold justify-self-start disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-sm text-green-700">
              Thanks — a loan officer will call you back shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-700">
              Something went wrong sending your message. Please call us
              directly instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
