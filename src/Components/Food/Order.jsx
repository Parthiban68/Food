import { useMemo, useState } from "react"
import { menu, categories } from "../../utils/link"
import {
  LuStar,
  LuHeart,
  LuPlus,
  LuCheck,
  LuLeaf,
  LuFlame,
  LuShoppingBag,
} from "react-icons/lu"

function VegMark({ veg }) {
  return (
    <span
      title={veg ? "Vegetarian" : "Contains meat"}
      className={`grid h-4 w-4 place-items-center rounded-[4px] border ${
        veg ? "border-emerald-600" : "border-ember"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          veg ? "bg-emerald-600" : "bg-ember"
        }`}
      />
    </span>
  )
}

function ProductCard({ item, liked, added, onLike, onAdd }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-ink/5 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur">
          {item.veg ? (
            <LuLeaf className="h-3 w-3 text-emerald-600" />
          ) : (
            <LuFlame className="h-3 w-3 text-ember" />
          )}
          {item.tag}
        </span>
        <button
          type="button"
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
          onClick={() => onLike(item.id)}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition-colors ${
            liked
              ? "bg-ember text-cream"
              : "bg-cream/85 text-ink hover:bg-cream"
          }`}
        >
          <LuHeart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold leading-tight text-ink">
            {item.name}
          </h3>
          <VegMark veg={item.veg} />
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-ink/55">
          <LuStar className="h-3.5 w-3.5 fill-mustard text-mustard" />
          <span className="font-semibold text-ink">{item.rating}</span>
          <span>({item.reviews} reviews)</span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/55">
          {item.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5">
          <p className="font-display text-xl font-semibold text-ink">
            ${item.price}.00
          </p>
          <button
            type="button"
            onClick={() => onAdd(item.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
              added
                ? "bg-emerald-600 text-white"
                : "bg-ink text-cream hover:bg-ember"
            }`}
          >
            {added ? (
              <>
                <LuCheck className="h-4 w-4" />
                Added
              </>
            ) : (
              <>
                <LuPlus className="h-4 w-4" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

function Order() {
  const [active, setActive] = useState("all")
  const [cart, setCart] = useState(0)
  const [liked, setLiked] = useState({})
  const [added, setAdded] = useState({})

  const filtered = useMemo(
    () => (active === "all" ? menu : menu.filter((m) => m.category === active)),
    [active]
  )

  const handleAdd = (id) => {
    setCart((c) => c + 1)
    setAdded((prev) => ({ ...prev, [id]: true }))
    window.setTimeout(
      () => setAdded((prev) => ({ ...prev, [id]: false })),
      1400
    )
  }

  const toggleLike = (id) =>
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <section id="menu" className="scroll-mt-24 py-16 sm:py-24">
      <div className="container">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">
              The menu
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink text-balance sm:text-5xl">
              Explore our dishes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/60">
              Fresh out of the oven and ready to order. Every plate is cooked
              when you tap add — nothing sits around.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-full border border-ink/10 bg-white/70 px-2 py-2 backdrop-blur sm:self-end">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-cream">
              <LuShoppingBag className="h-4 w-4" />
            </span>
            <span className="pr-2 text-sm font-semibold text-ink">
              Cart &middot; {cart}
            </span>
          </div>
        </div>

        <div className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                active === cat.id
                  ? "bg-ink text-cream shadow-soft"
                  : "border border-ink/10 bg-white/60 text-ink/60 hover:border-ink/25 hover:text-ink"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              liked={!!liked[item.id]}
              added={!!added[item.id]}
              onLike={toggleLike}
              onAdd={handleAdd}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Order
