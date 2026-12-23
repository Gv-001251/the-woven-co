"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, AlertCircle, Mail } from "lucide-react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateEmail = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Please enter an email address to join the drop list.";
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      return "Enter an email address in the format you@example.com.";
    }
    return "";
  };

  const handleBlur = () => {
    setTouched(true);
    setErrorMessage(validateEmail(email));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    setEmail(nextVal);
    if (touched) {
      setErrorMessage(validateEmail(nextVal));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const err = validateEmail(email);
    setErrorMessage(err);

    if (err) {
      inputRef.current?.focus();
      return;
    }

    setSubmittedEmail(email.trim());
    setEmail("");
    setTouched(false);
    setErrorMessage("");
  };

  const showError = touched && Boolean(errorMessage);

  return (
    <section id="newsletter" className="px-3 py-10 sm:px-6 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-charcoal px-6 py-14 text-ivory shadow-xl sm:rounded-[34px] sm:px-12 sm:py-20 lg:px-16"
      >
        {/* Subtle Woven Stitch Decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[22px] border border-ivory/10 sm:inset-6 sm:rounded-[28px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terracotta/25 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-beige">
            <Mail className="h-3.5 w-3.5 text-terracotta" />
            <span>SECTION 09 · PRIVATE DROP ACCESS</span>
          </span>

          <h2 className="mt-5 font-serif text-4xl font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-white sm:text-6xl">
            YOUR NEXT FAVOURITE LOOK STARTS HERE.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory/75 sm:text-base">
            Get the latest drops, exclusive collections and style inspiration delivered straight to your inbox.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <AnimatePresence mode="wait">
              {submittedEmail ? (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="rounded-3xl border border-beige/30 bg-white/10 p-6 text-left backdrop-blur-md"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-beige" />
                    <div className="flex-1">
                      <h3 className="font-serif text-2xl font-semibold text-white">
                        You&apos;re on the Chicago Dispatch List
                      </h3>
                      <p className="mt-1.5 text-sm text-ivory/80">
                        Confirmed for <strong className="text-white">{submittedEmail}</strong>. You&apos;ll receive early lookbook previews and Capsule 04 release notes.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedEmail(null)}
                        className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-beige underline underline-offset-4 hover:text-white"
                      >
                        Subscribe another address
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="newsletter-form"
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-left"
                >
                  <label
                    htmlFor="newsletter-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-beige/85"
                  >
                    Email Address{" "}
                    <span className="normal-case tracking-normal text-ivory/50">
                      (Format: you@example.com)
                    </span>
                  </label>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      ref={inputRef}
                      id="newsletter-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="alex.rivera@example.com"
                      aria-invalid={showError ? "true" : "false"}
                      aria-describedby={showError ? "newsletter-error" : undefined}
                      className={`newsletter-input flex-1 rounded-full border px-6 py-4 text-sm text-white placeholder:text-ivory/40 bg-white/10 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-terracotta ${
                        showError
                          ? "user-invalid-fallback border-terracotta bg-terracotta/15"
                          : "border-ivory/25"
                      }`}
                    />
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  </div>

                  {/* Post-interaction Error Feedback */}
                  <div className="mt-2.5 min-h-[22px]">
                    {showError && (
                      <p
                        id="newsletter-error"
                        role="alert"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4B4A9]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errorMessage}</span>
                      </p>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
