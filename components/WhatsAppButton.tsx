import { site } from "@/lib/site";

/** Floating WhatsApp chat button shown on every page (bottom-right). Opens a chat with the business number. */
export default function WhatsAppButton() {
  const href = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent("Hi SEYON, I'd like to know more about your services.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6"
    >
      {/* label slides in on hover (desktop) */}
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-gold/60 bg-ink/95 px-4 py-2 text-[14px] font-medium whitespace-nowrap text-white opacity-0 shadow-[0_6px_20px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative grid size-[56px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] ring-2 ring-gold/70 transition-transform duration-300 group-hover:scale-110 sm:size-[60px]">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25 [animation-duration:2.4s] motion-reduce:hidden" />
        <svg viewBox="0 0 32 32" aria-hidden className="relative size-[30px] sm:size-[32px]" fill="currentColor">
          <path d="M16.004 3C9.38 3 3.99 8.39 3.99 15.016c0 2.12.554 4.19 1.607 6.016L3.9 27.1l6.24-1.637a11.98 11.98 0 0 0 5.86 1.524h.005c6.623 0 12.013-5.39 12.013-12.016 0-3.21-1.25-6.228-3.52-8.497A11.94 11.94 0 0 0 16.004 3Zm0 21.96h-.004a9.95 9.95 0 0 1-5.074-1.39l-.364-.216-3.703.972.988-3.61-.237-.371a9.93 9.93 0 0 1-1.524-5.33c0-5.507 4.48-9.988 9.992-9.988 2.668 0 5.176 1.04 7.062 2.928a9.92 9.92 0 0 1 2.922 7.066c-.002 5.508-4.483 9.94-9.958 9.94Zm5.477-7.48c-.3-.15-1.776-.876-2.051-.976-.275-.1-.475-.15-.675.15-.2.3-.775.976-.95 1.176-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.413-1.49-.892-.795-1.494-1.777-1.669-2.077-.175-.3-.019-.462.131-.611.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.627-.925-2.228-.243-.585-.49-.506-.675-.515l-.575-.01c-.2 0-.525.075-.8.375-.275.3-1.05 1.026-1.05 2.502 0 1.476 1.075 2.902 1.225 3.102.15.2 2.116 3.231 5.126 4.531.716.309 1.275.494 1.711.632.719.229 1.373.196 1.89.119.577-.086 1.776-.726 2.026-1.427.25-.7.25-1.301.175-1.426-.075-.125-.275-.2-.575-.35Z" />
        </svg>
      </span>
    </a>
  );
}
