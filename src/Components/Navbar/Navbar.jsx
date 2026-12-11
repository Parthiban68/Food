import { useEffect, useState } from "react"
import { link } from "../../utils/link"
import { LuMapPin, LuShoppingBag, LuMenu, LuX, LuArrowRight } from "react-icons/lu"

function Logo() {
  return (
    <a href="#home" className="group flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest shadow-soft transition-transform duration-300 group-hover:-rotate-6">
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
      <span className="font-display text-2xl font-semibold tracking-tight text-ink">
        Ember
      </span>
    </a>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/5 bg-cream/80 py-2 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-4"
      }`}
    >
      <nav className="container grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <Logo />

        <ul className="hidden items-center justify-center gap-1 lg:flex">
          {link.map((item) => (
            <li key={item.id}>
              <a
                href={item.path}
                className="rounded-full px-4 py-2 text-sm font-medium text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:text-ink md:flex"
          >
            <LuMapPin className="h-4 w-4 text-ember" />
            Miami
          </a>

          <button
            type="button"
            aria-label="Open cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/70 text-ink transition-colors hover:border-ink/20 hover:bg-white"
          >
            <LuShoppingBag className="h-[18px] w-[18px]" />
            <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-ember text-[10px] font-semibold text-cream">
              2
            </span>
          </button>

          <a
            href="#menu"
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-ember sm:inline-flex"
          >
            Order now
            <LuArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/70 text-ink lg:hidden"
          >
            {open ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="container pb-4 pt-2">
            <ul className="flex flex-col gap-1 rounded-3xl border border-ink/5 bg-white/80 p-3 backdrop-blur-xl">
              {link.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href="#menu"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-ember px-4 py-3 text-sm font-semibold text-cream"
                >
                  Order now
                  <LuArrowRight className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
