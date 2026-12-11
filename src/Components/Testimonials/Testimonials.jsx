import { testimonials } from "../../utils/link"
import about1 from "../../assets/Images/about1.jpg"
import card6 from "../../assets/Images/card6.jpg"
import card3 from "../../assets/Images/card3.jpg"
import { LuStar, LuQuote } from "react-icons/lu"

const avatars = [about1, card6, card3]

function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-24 py-16 sm:py-24">
      <div className="container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">
              Reviews
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink text-balance sm:text-5xl">
              Loved by thousands
            </h2>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white/60 px-5 py-3 backdrop-blur">
            <span className="font-display text-3xl font-semibold text-ink">4.9</span>
            <div>
              <div className="flex gap-0.5 text-ember">
                {Array.from({ length: 5 }).map((_, i) => (
                  <LuStar key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-ink/55">from 2,400+ reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.id}
              className="group flex flex-col rounded-[1.75rem] border border-ink/5 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-ember">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <LuStar key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <LuQuote className="h-8 w-8 text-ember/15 transition-colors group-hover:text-ember/30" />
              </div>

              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink/70">
                “{t.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/5 pt-5">
                <img
                  src={avatars[i]}
                  alt={t.name}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
