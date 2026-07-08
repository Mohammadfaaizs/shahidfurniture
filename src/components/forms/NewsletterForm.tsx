"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDone(true);
    event.currentTarget.reset();
  }
  return (
    <form className="self-end" onSubmit={submit}>
      <label htmlFor="newsletter" className="text-xs uppercase tracking-[.2em] text-white/55">Email address</label>
      <div className="mt-3 flex border-b border-white/50 py-3"><input id="newsletter" type="email" required placeholder="you@example.com" className="w-full bg-transparent text-lg outline-none placeholder:text-white/35" /><button aria-label="Subscribe">{done ? <Check /> : <ArrowRight />}</button></div>
      <p className="mt-4 text-xs leading-5 text-white/45">{done ? "Subscribed in this frontend demo." : "By subscribing you agree to receive editorial and product updates."}</p>
    </form>
  );
}
