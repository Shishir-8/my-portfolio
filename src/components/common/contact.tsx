import { FaEnvelope, FaPhone } from "react-icons/fa";
import { FlickeringGrid } from "../ui/flickering-grid";

export default function ContactSection() {
  return (
    <section className="pb-24">
      <div>
        <div className="relative rounded-3xl border p-8 md:p-12 bg-white dark:bg-zinc-900 dark:border-zinc-700">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-md bg-black px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-black z-10">
            Contact Me
          </div>

          <div className="absolute inset-0 top-0 left-0 right-0 h-45 overflow-hidden z-0 rounded-3xl">
            <FlickeringGrid
              className="h-full w-full"
              squareSize={2}
              gridGap={2}
              style={{
                maskImage: "linear-gradient(to bottom, black, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black, transparent)",
              }}
            />
          </div>

          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Get in Touch
            </h2>

            <p className="mt-4 text-muted-foreground">
              I'm always excited to meet new people, collaborate on interesting
              projects, and learn about fresh ideas. Don't hesitate to reach
              out—let's start a conversation.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Email Button */}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=srish821@gmail.com"
              className="group relative inline-flex min-w-[180px] items-center justify-center gap-3 overflow-hidden rounded-xl bg-zinc-950 px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-zinc-950/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-950/30 dark:bg-white dark:text-zinc-950 dark:shadow-white/10"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-zinc-700 to-zinc-950 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-zinc-200 dark:to-white" />

              <span className="relative flex size-8 items-center justify-center rounded-lg bg-white/10 transition-transform duration-300 group-hover:rotate-[-8deg] dark:bg-black/5">
                <FaEnvelope className="text-base" />
              </span>

              <span className="relative flex flex-col items-start">
                <span>Email Me</span>
                <span className="text-[10px] font-normal opacity-60">
                  Let's talk
                </span>
              </span>

              <span className="relative ml-2 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/9779806247212"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex min-w-[180px] items-center justify-center gap-3 overflow-hidden rounded-xl border border-green-600/20 bg-green-50 px-7 py-3.5 text-sm font-medium text-green-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:bg-green-100 hover:shadow-lg hover:shadow-green-600/15 dark:border-green-400/20 dark:bg-green-950/40 dark:text-green-400 dark:hover:bg-green-900/50"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-green-600 text-white transition-transform duration-300 group-hover:scale-110 dark:bg-green-500">
                <FaPhone className="text-sm" />
              </span>

              <span className="flex flex-col items-start">
                <span>WhatsApp</span>
                <span className="text-[10px] font-normal opacity-60">
                  Quick response
                </span>
              </span>

              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
