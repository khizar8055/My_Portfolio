"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const headingLines = ["Let's Build", "Together."];

type ContactCard = {
  id: string;
  title: string;
  value: string;
  href: string;
  icon: string;
  cta: string;
  description: string;
};

const contactCards: ContactCard[] = [
  {
    id: "email",
    title: "Email",
    value: "khizarlodhi04@gmail.com",
    href: "mailto:khizarlodhi04@gmail.com",
    icon: "✉",
    cta: "Send Email",
    description: "Fastest response for project inquiries",
  },
  {
    id: "phone",
    title: "Phone",
    value: "+92 3437782618",
    href: "tel:+923437782618",
    icon: "☎",
    cta: "Call Now",
    description: "Available during business hours",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    value: "linkedin.com/in/khizar-lodhi",
    href: "https://linkedin.com/in/khizar-lodhi",
    icon: "in",
    cta: "Connect",
    description: "Let us connect professionally",
  },
];

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const headingCharRefs = useRef<HTMLSpanElement[][]>([[], []]);
  const sentTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const errorTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const scheduleSentDismiss = () => {
    if (sentTimeoutRef.current) {
      clearTimeout(sentTimeoutRef.current);
    }
    sentTimeoutRef.current = setTimeout(() => {
      setIsSent(false);
    }, 5000);
  };

  const scheduleErrorDismiss = () => {
    if (errorTimeoutRef.current) {
      clearTimeout(errorTimeoutRef.current);
    }
    errorTimeoutRef.current = setTimeout(() => {
      setSubmitError("");
    }, 5000);
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters";
    } else if (name.trim().length > 50) {
      nextErrors.name = "Name must be less than 50 characters";
    }

    if (!email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address";
    }

    if (!message.trim()) {
      nextErrors.message = "Message is required";
    } else if (message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters";
    } else if (message.trim().length > 1000) {
      nextErrors.message = "Message must be less than 1000 characters";
    }

    return nextErrors;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: -24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );

        const headingTl = gsap.timeline({
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            once: true,
          },
        });

        headingCharRefs.current.forEach((line, lineIndex) => {
          headingTl.fromTo(
            line,
            { y: "110%", opacity: 0, rotation: 8 },
            {
              y: "0%",
              opacity: 1,
              rotation: 0,
              duration: 0.72,
              stagger: 0.024,
              ease: "power4.out",
            },
            lineIndex === 0 ? 0 : ">-=0.4",
          );
        });
      }

      if (cardsRef.current) {
        const cardNodes = cardsRef.current.querySelectorAll("[data-contact-card]");
        gsap.fromTo(
          cardNodes,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      }

      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: formRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => {
      if (sentTimeoutRef.current) {
        clearTimeout(sentTimeoutRef.current);
      }
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current);
      }
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.setProperty("--shine-x", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--shine-y", `${(y / rect.height) * 100}%`);
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
  };

  const handleMouseLeave = (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitError("");
    setErrors({});

    if (honeypot) {
      setIsSent(true);
      scheduleSentDismiss();
      return;
    }

    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          timestamp: new Date().toISOString(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.error ?? `Submission failed with status ${response.status}`);
      }

      setIsSent(true);
      setName("");
      setEmail("");
      setMessage("");
      setHoneypot("");
      scheduleSentDismiss();
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send right now. Please try again or use direct email.",
      );
      scheduleErrorDismiss();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative px-4 sm:px-6 py-20 md:px-10 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(700px 380px at 16% 14%, rgba(34,197,94,0.10), transparent 60%), radial-gradient(820px 450px at 90% 72%, rgba(6,182,212,0.11), transparent 62%), #040b10",
        }}
      />
      <div className="mx-auto max-w-7xl">
        <div ref={headingRef} className="mb-12 sm:mb-16">
          <h2 className="text-[clamp(36px,7vw,96px)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-white">
            {headingLines.map((line, lineIndex) => (
              <div key={line} className="overflow-hidden">
                {line.split("").map((char, charIndex) => (
                  <span
                    key={`${line}-${charIndex}`}
                    ref={(node) => {
                      if (!node) {
                        return;
                      }
                      headingCharRefs.current[lineIndex][charIndex] = node;
                    }}
                    className={`inline-block ${lineIndex === 1 ? "gradient-text" : ""}`}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </div>
            ))}
          </h2>

          <p className="mt-3 sm:mt-4 max-w-2xl text-xs sm:text-sm text-white/65">
            Have an idea, product brief, or scaling challenge? Send details and I will respond with a practical plan and timeline.
          </p>
        </div>

        <div ref={cardsRef} className="mb-8 grid grid-cols-1 gap-3 sm:gap-4 md:mb-14 md:grid-cols-3">
          {contactCards.map((card) => (
            <a
              key={card.id}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={card.href.startsWith("http") ? "noreferrer" : undefined}
              data-contact-card
              data-magnetic
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-cyan-400/25 bg-[#08141d] p-3 sm:p-5 transition-colors duration-300 hover:border-cyan-300/60"
              style={{ transition: "transform 0.15s ease" }}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-inherit"
                style={{
                  background:
                    "radial-gradient(circle at var(--shine-x, 50%) var(--shine-y, 50%), rgba(34,211,238,0.12), transparent 62%)",
                }}
              />

              <div className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-300/25 bg-cyan-400/10 text-lg text-cyan-200 transition-colors duration-300 group-hover:bg-cyan-400/15">
                {card.icon}
              </div>

              <p className="relative z-10 mt-4 text-xs uppercase tracking-[0.2em] text-cyan-100/70">{card.title}</p>
              <p className="relative z-10 mt-2 text-sm font-semibold text-white">{card.value}</p>
              <p className="relative z-10 mt-1 text-xs text-white/55">{card.description}</p>
              <p className="relative z-10 mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-200 transition-colors duration-300 group-hover:text-cyan-100">
                {card.cta}
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
              </p>
            </a>
          ))}
        </div>

        <form ref={formRef} onSubmit={handleSubmit} aria-busy={isLoading} className="rounded-xl sm:rounded-2xl border border-cyan-400/25 bg-[#091621] p-4 sm:p-6 md:p-8">
          <h3 className="mb-4 sm:mb-6 text-lg sm:text-2xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
            Send Me A Message
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:gap-6">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs sm:text-sm font-semibold text-white/85 uppercase tracking-wide">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                required
                disabled={isLoading}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={`w-full border-0 border-b-2 bg-transparent pb-2 sm:pb-3 text-xs sm:text-sm text-white outline-none transition-colors duration-300 placeholder:text-white/40 ${
                  errors.name
                    ? "border-red-500/70 focus:border-red-500"
                    : "border-white/20 focus:border-cyan-300"
                }`}
              />
              {errors.name && (
                <p id="name-error" className="mt-2 text-xs text-red-300">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs sm:text-sm font-semibold text-white/85 uppercase tracking-wide">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                required
                disabled={isLoading}
                placeholder="your@email.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={`w-full border-0 border-b-2 bg-transparent pb-2 sm:pb-3 text-xs sm:text-sm text-white outline-none transition-colors duration-300 placeholder:text-white/40 ${
                  errors.email
                    ? "border-red-500/70 focus:border-red-500"
                    : "border-white/20 focus:border-cyan-300"
                }`}
              />
              {errors.email && (
                <p id="email-error" className="mt-2 text-xs text-red-300">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs sm:text-sm font-semibold text-white/85 uppercase tracking-wide">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={message}
                maxLength={1000}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                required
                disabled={isLoading}
                placeholder="Tell me about your project goals and timeline..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : "message-count"}
                className={`w-full resize-none border-0 border-b-2 bg-transparent pb-2 sm:pb-3 text-xs sm:text-sm text-white outline-none transition-colors duration-300 placeholder:text-white/40 ${
                  errors.message
                    ? "border-red-500/70 focus:border-red-500"
                    : "border-white/20 focus:border-cyan-300"
                }`}
              />
              {errors.message && (
                <p id="message-error" className="mt-2 text-xs text-red-300">
                  {errors.message}
                </p>
              )}
              <p id="message-count" className="mt-2 text-xs text-white/50">
                {message.length}/1000 characters
              </p>
            </div>
          </div>

          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          {submitError && (
            <div className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4" role="status" aria-live="polite">
              <p className="text-sm text-red-200">{submitError}</p>
            </div>
          )}

          {isSent && (
            <div className="mt-6 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4" role="status" aria-live="polite">
              <p className="text-sm font-semibold text-emerald-200">Message sent successfully. I will get back to you within 24 hours.</p>
            </div>
          )}

          <button
            type="submit"
            data-magnetic
            disabled={isLoading || isSent}
            className={`mt-8 inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold transition-colors duration-300 ${
              isLoading
                ? "cursor-not-allowed border border-white/20 bg-white/10 text-white/60"
                : isSent
                  ? "cursor-not-allowed border border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                  : "border border-cyan-400 bg-cyan-400/15 text-cyan-100 hover:bg-cyan-400/25"
            }`}
          >
            {isLoading ? (
              <>
                <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Sending...
              </>
            ) : isSent ? (
              <>
                <span className="mr-2">✓</span>
                Message Sent
              </>
            ) : (
              <>
                <span className="mr-2">→</span>
                Send Message
              </>
            )}
          </button>

          <p className="mt-6 text-xs text-white/50">
            Your information is used only to respond to your inquiry and is never shared with third parties.
          </p>
        </form>
      </div>
    </section>
  );
}
