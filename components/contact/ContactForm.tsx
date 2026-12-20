"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown, CircleCheck, Layers, Mail, MessageSquareMore, PhoneCall, Send, User } from "lucide-react";

const enquiryOptions = [
  "Equity Trading",
  "Commodity Trading",
  "Derivatives (F&O)",
  "Mutual Funds",
  "Portfolio Management",
  "Trading Education",
  "Algo Trading",
  "Forex Trading",
  "Account Assistance",
  "Other",
];

type Fields = { name: string; email: string; phone: string; enquiry: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", enquiry: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email.";
  if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a valid phone number.";
  if (!f.enquiry) e.enquiry = "Please choose an enquiry type.";
  if (f.message.trim().length < 10) e.message = "Please write a short message (10+ characters).";
  return e;
}

function FieldWrap({ icon, error, children, top = false }: { icon: ReactNode; error?: string; children: ReactNode; top?: boolean }) {
  return (
    <div>
      <div className="relative">
        <span className={`pointer-events-none absolute left-4 text-gold-bright ${top ? "top-4" : "top-1/2 -translate-y-1/2"}`}>{icon}</span>
        {children}
      </div>
      {error && <p className="mt-1.5 pl-1 text-[13px] text-down">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // TODO: send the enquiry to your backend / email service here.
    setSent(true);
    setF(empty);
  };

  if (sent) {
    return (
      <div role="status" className="animate-page-in flex flex-col items-center py-16 text-center">
        <CircleCheck className="size-16 text-gold-bright" strokeWidth={1.5} />
        <h3 className="mt-4 text-[26px] font-semibold text-white">Message sent!</h3>
        <p className="mt-2 max-w-[380px] text-[16.5px] text-body">
          Thank you for contacting SEYON Investing. Our team will get back to you shortly.
        </p>
        <button onClick={() => setSent(false)} className="btn-outline mt-7 h-12 px-6 text-[16px]">
          Send another message
        </button>
      </div>
    );
  }

  const iconCls = "size-[22px]";
  const base = "field h-[56px] pl-[52px] pr-4 text-[16.5px]";

  return (
    <form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldWrap icon={<User className={iconCls} strokeWidth={1.7} />} error={errors.name}>
          <input aria-label="Your name" placeholder="Your Name *" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!errors.name} className={base} />
        </FieldWrap>
        <FieldWrap icon={<Mail className={iconCls} strokeWidth={1.7} />} error={errors.email}>
          <input type="email" aria-label="Your email" placeholder="Your Email *" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={!!errors.email} className={base} />
        </FieldWrap>
      </div>
      <FieldWrap icon={<PhoneCall className={iconCls} strokeWidth={1.7} />} error={errors.phone}>
        <input type="tel" aria-label="Your phone number" placeholder="Your Phone Number *" autoComplete="tel" value={f.phone} onChange={set("phone")} aria-invalid={!!errors.phone} className={base} />
      </FieldWrap>
      <FieldWrap icon={<Layers className={`${iconCls} fill-gold/40`} strokeWidth={1.7} />} error={errors.enquiry}>
        <select
          aria-label="Enquiry about"
          value={f.enquiry}
          onChange={set("enquiry")}
          aria-invalid={!!errors.enquiry}
          className={`${base} cursor-pointer appearance-none pr-12 ${f.enquiry ? "text-white" : "text-[#e6e6e6]"}`}
        >
          <option value="" disabled>
            Enquiry About *
          </option>
          {enquiryOptions.map((o) => (
            <option key={o} value={o} className="bg-[#151515] text-white">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-5 size-5 -translate-y-1/2 text-white" />
      </FieldWrap>
      <FieldWrap top icon={<MessageSquareMore className={iconCls} strokeWidth={1.7} />} error={errors.message}>
        <textarea
          aria-label="Your message"
          placeholder="Your Message *"
          rows={6}
          value={f.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          className="field min-h-[160px] resize-y pt-4 pr-4 pl-[52px] text-[16.5px]"
        />
      </FieldWrap>
      <div className="flex justify-center pt-3">
        <button type="submit" className="btn-gold h-[62px] w-full max-w-[420px] text-[21px] font-semibold">
          <Send className="size-6" strokeWidth={1.9} />
          Send Message
        </button>
      </div>
    </form>
  );
}
