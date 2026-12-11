import about1 from "../../assets/Images/about1.jpg"
import about2 from "../../assets/Images/about2.jpg"
import about3 from "../../assets/Images/about3.jpg"
import { LuArrowRight, LuCheck, LuFlame } from "react-icons/lu"

const highlights = [
  "Locally sourced, small-batch produce",
  "Cooked to order — never pre-packaged",
  "Carbon-neutral delivery fleet",
]

const About = () => {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-sand py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-ember/10 blur-[120px]" />

      <div className="container relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1 row-span-2 overflow-hidden rounded-[1.75rem]">
              <img
                src={about1}
                alt="Chef plating a dish"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[1.75rem]">
              <img
                src={about2}
                alt="Fresh ingredients"
                className="aspect-square h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[1.75rem]">
              <img
                src={about3}
                alt="Our kitchen at work"
                className="aspect-square h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-ink/5 bg-cream p-4 shadow-card sm:-left-6">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-ember text-cream">
              <LuFlame className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-2xl font-semibold text-ink">8 yrs</p>
              <p className="text-xs text-ink/55">feeding Miami</p>
            </div>
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">
            Our story
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink text-balance sm:text-5xl">
            Fire in the kitchen,
            <br />
            love in every box.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/65">
            Ember started with one wood-fired oven and a stubborn belief: food
            should taste like someone cared. A decade later, we still cook every
            plate to order with produce from growers just down the road.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/65">
            No shortcuts, no freezers, no mystery ingredients — just honest
            food, made fresh and delivered while it&rsquo;s still steaming.
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-cream">
                  <LuCheck className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium text-ink/80">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#menu"
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-ember"
          >
            Meet the kitchen
            <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
