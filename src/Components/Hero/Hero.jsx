import hero1 from "../../assets/Images/hero1.png"
import { card1, card3, card6, about1 } from "../../assets/image"
import { LuArrowRight, LuStar, LuBike, LuLeaf } from "react-icons/lu"

const avatars = [card1, card3, card6, about1]

function Hero() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-mustard/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-ember/15 blur-[110px]" />

      <div className="container relative grid items-center gap-14 pb-16 pt-28 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-24 lg:pt-36">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            Wood-fired &middot; delivered in 30 min
          </span>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-ink text-balance sm:text-6xl lg:text-[4.7rem]">
            Wood-fired flavor,
            <br className="hidden sm:block" /> delivered with{" "}
            <span className="relative whitespace-nowrap italic text-ember">
              soul
              <svg
                className="absolute -bottom-3 left-0 h-3 w-full text-ember/50"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8c40-6 120-8 196-3"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-7 max-w-md text-base leading-relaxed text-ink/65 sm:text-lg">
            Chef-crafted meals from the best local kitchens — packed fresh,
            cooked over real fire, and at your door in under 30 minutes.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3.5 text-sm font-semibold text-cream shadow-soft transition-all duration-300 hover:bg-emberDark hover:shadow-card"
            >
              Order now
              <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-white"
            >
              Explore menu
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="h-10 w-10 rounded-full border-2 border-cream object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-ember">
                {Array.from({ length: 5 }).map((_, i) => (
                  <LuStar key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
                <span className="ml-1 text-sm font-semibold text-ink">4.9</span>
              </div>
              <p className="text-xs text-ink/55">Loved by 12,000+ foodies</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] animate-fade-up [animation-delay:150ms] lg:max-w-none">
          <div className="absolute -inset-5 rounded-[3.5rem] bg-gradient-to-tr from-mustard/40 via-ember/20 to-transparent blur-2xl" />

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/50 bg-forest shadow-float">
            <img
              src={hero1}
              alt="A freshly plated dish"
              className="aspect-[5/4] h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent" />
          </div>

          <div className="absolute -left-3 top-6 flex items-center gap-3 rounded-2xl border border-ink/5 bg-cream/95 p-3 pr-5 shadow-card backdrop-blur sm:-left-6">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <LuBike className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-xs text-ink/50">Delivery in</p>
              <p className="text-sm font-semibold text-ink">30 minutes</p>
            </div>
          </div>

          <div className="absolute -bottom-6 right-2 flex items-center gap-3 rounded-2xl border border-ink/5 bg-cream/95 p-3 pr-5 shadow-card backdrop-blur sm:right-6">
            <img
              src={card1}
              alt=""
              className="h-12 w-12 rounded-xl object-cover"
            />
            <div className="leading-tight">
              <p className="text-xs text-ink/50">Today&rsquo;s special</p>
              <p className="text-sm font-semibold text-ink">
                Smoky Ember Stack
              </p>
              <p className="text-xs font-semibold text-ember">$18.00</p>
            </div>
          </div>

          <div className="absolute -right-2 -top-6 hidden h-24 w-24 sm:block lg:-right-5">
            <div className="relative h-full w-full">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="stamp"
                    d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                  />
                </defs>
                <text className="fill-forest text-[10px] font-semibold uppercase tracking-[0.22em]">
                  <textPath href="#stamp">
                    Fresh daily &middot; Wood fired &middot; Hand made &middot;
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-cream">
                  <LuLeaf className="h-5 w-5" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container relative">
        <div className="grid grid-cols-3 divide-x divide-ink/10 rounded-3xl border border-ink/10 bg-white/50 py-6 backdrop-blur">
          {[
            { value: "12k+", label: "Happy customers" },
            { value: "4.9", label: "Average rating" },
            { value: "30 min", label: "Avg. delivery" },
          ].map((stat) => (
            <div key={stat.label} className="px-4 text-center sm:px-8">
              <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-wider text-ink/50 sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
