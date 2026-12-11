import { useState } from "react"
import card1 from "../../assets/Images/card1.jpg"
import {
  LuArrowRight,
  LuArrowUpRight,
  LuMapPin,
  LuPhone,
  LuMail,
  LuInstagram,
  LuTwitter,
  LuFacebook,
  LuCheck,
} from "react-icons/lu"

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#home" },
      { label: "Menu", href: "#menu" },
      { label: "Our story", href: "#about" },
      { label: "Reviews", href: "#reviews" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Sustainability", href: "#" },
    ],
  },
]

function FooterLogo() {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cream">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <path
            d="M32 15c3.6 6.6 3.4 11.2.9 15.6 3-1.6 5.2-4.2 6.1-7.6 3.6 4.2 5 9 5 12.6C44 43.9 38.6 49 32 49s-12-5.1-12-13.4c0-4.4 1.8-9.4 5.6-13.2-.2 3.4.6 6 2.4 7.6C27.8 24.6 28.4 19.9 32 15z"
            fill="#F2B84B"
          />
          <path
            d="M32 32c2.4 3 3.8 5.4 3.8 8.2 0 3.1-1.7 5.3-3.8 5.3s-3.8-2.2-3.8-5.3c0-2.8 1.4-5.2 3.8-8.2z"
            fill="#E4572E"
          />
        </svg>
      </span>
      <span className="font-display text-2xl font-semibold text-cream">
        Ember
      </span>
    </a>
  )
}

function Footer() {
  const [email, setEmail] = useState("")
  const [done, setDone] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setDone(true)
    setEmail("")
  }

  return (
    <footer id="contact" className="scroll-mt-24 bg-cream">
      <div className="container p-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ember px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-emberDark/60 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-mustard/30 blur-3xl" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/70">
                Order in minutes
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-[1] tracking-tight text-cream text-balance sm:text-5xl lg:text-6xl">
                Hungry? Let&rsquo;s fix that.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/75 sm:text-base">
                Join the list and get <span className="font-semibold text-cream">20% off</span> your
                first wood-fired order — plus early access to new dishes.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-cream/20 bg-cream/10 px-5 py-3.5 text-sm text-cream placeholder:text-cream/50 focus:border-cream/50 focus:outline-none focus:ring-2 focus:ring-cream/20"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest"
                >
                  {done ? (
                    <>
                      <LuCheck className="h-4 w-4" />
                      You&rsquo;re in
                    </>
                  ) : (
                    <>
                      Claim 20% off
                      <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
              <p className="mt-3 text-xs text-cream/55">
                No spam, no hidden fees. Unsubscribe anytime.
              </p>
            </div>

            <div className="relative hidden justify-self-center lg:block">
              <div className="absolute inset-0 -m-4 rounded-full border border-cream/20" />
              <img
                src={card1}
                alt="Signature dish"
                className="h-64 w-64 rotate-3 rounded-full object-cover shadow-float ring-8 ring-cream/10"
              />
              <div className="absolute -bottom-3 -left-6 flex items-center gap-2 rounded-2xl bg-cream px-4 py-2.5 shadow-card">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ember text-cream">
                  <LuArrowUpRight className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] text-ink/50">Free delivery</p>
                  <p className="text-xs font-semibold text-ink">On your first order</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-ink">
        <div className="container pt-14">
          <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
            <div>
              <FooterLogo />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/55">
                Wood-fired, chef-crafted meals delivered hot across Miami. Real
                food, made by people who care.
              </p>
              <div className="mt-6 flex gap-2">
                {[LuInstagram, LuTwitter, LuFacebook].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-cream/70 transition-colors hover:bg-ember hover:text-cream"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-cream">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-cream/55 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="text-sm font-semibold text-cream">Get in touch</h4>
              <ul className="mt-4 space-y-3 text-sm text-cream/55">
                <li className="flex items-start gap-2.5">
                  <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  128 Ember Lane, Miami, FL 33101
                </li>
                <li className="flex items-center gap-2.5">
                  <LuPhone className="h-4 w-4 shrink-0 text-ember" />
                  +1 (305) 555-0142
                </li>
                <li className="flex items-center gap-2.5">
                  <LuMail className="h-4 w-4 shrink-0 text-ember" />
                  hello@emberfood.co
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-cream/45 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} Ember Food Co. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="transition-colors hover:text-cream">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-cream">
                Terms
              </a>
              <a href="#" className="transition-colors hover:text-cream">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
