import { features } from "../../utils/link"
import card9 from "../../assets/Images/card9.jpg"
import {
  LuLeaf,
  LuZap,
  LuChefHat,
  LuShieldCheck,
  LuArrowRight,
} from "react-icons/lu"

const icons = {
  leaf: LuLeaf,
  zap: LuZap,
  chef: LuChefHat,
  shield: LuShieldCheck,
}

const iconStyles = {
  leaf: "bg-cream text-forest",
  zap: "bg-ember text-cream",
  chef: "bg-mustard text-ink",
  shield: "bg-white/10 text-cream ring-1 ring-white/15",
}

function Whyto() {
  return (
    <section className="relative overflow-hidden bg-forest py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-ember/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-mustard/10 blur-[110px]" />

      <div className="container relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-mustard">
              Why Ember
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-cream text-balance sm:text-5xl">
              Built for people who love good food
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream/60">
            We obsess over the details most kitchens skip — because a great meal
            is more than what&rsquo;s on the plate.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          {features.map((feature) => {
            const Icon = icons[feature.icon]
            return (
              <div
                key={feature.id}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:bg-white/[0.08]"
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${iconStyles[feature.icon]}`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-cream">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/60">
                  {feature.description}
                </p>
              </div>
            )
          })}

          <div className="relative min-h-[300px] overflow-hidden rounded-[1.75rem] lg:col-start-3 lg:row-span-2 lg:row-start-1">
            <img
              src={card9}
              alt="A signature dish"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="rounded-full bg-cream/90 px-3 py-1 text-[11px] font-semibold text-forest">
                Signature plate
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-cream">
                Cooked over real flame, never a microwave.
              </h3>
              <a
                href="#menu"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-mustard transition-colors hover:text-cream"
              >
                Taste the difference
                <LuArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Whyto
