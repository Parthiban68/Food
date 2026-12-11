import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/free-mode"

import { FreeMode } from "swiper/modules"
import { LuStar, LuClock, LuArrowUpRight } from "react-icons/lu"
import { menu } from "../../utils/link"

const trending = menu.slice(0, 7)

function Banner() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">
              Taste the difference
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Hot right now
            </h2>
          </div>
          <a
            href="#menu"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-white"
          >
            View full menu
            <LuArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-10">
          <Swiper
            modules={[FreeMode]}
            freeMode
            grabCursor
            spaceBetween={20}
            slidesPerView={1.25}
            breakpoints={{
              480: { slidesPerView: 1.8, spaceBetween: 20 },
              640: { slidesPerView: 2.4, spaceBetween: 24 },
              1024: { slidesPerView: 3.3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 28 },
            }}
            className="!overflow-visible"
          >
            {trending.map((item) => (
              <SwiperSlide key={item.id}>
                <article className="group relative overflow-hidden rounded-[1.75rem] border border-ink/5 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

                    <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur">
                      {item.tag}
                    </span>
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ink/55 px-2.5 py-1 text-[11px] font-semibold text-cream backdrop-blur">
                      <LuStar className="h-3 w-3 fill-mustard text-mustard" />
                      {item.rating}
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-4 text-cream">
                      <h3 className="font-display text-xl font-semibold leading-tight">
                        {item.name}
                      </h3>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-lg font-semibold text-mustard">
                          ${item.price}.00
                        </span>
                        <span className="flex items-center gap-1 text-xs text-cream/80">
                          <LuClock className="h-3.5 w-3.5" />
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

export default Banner
