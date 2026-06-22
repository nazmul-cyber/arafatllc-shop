import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import type { Review } from '../data/reviews'

const HAPPY_CLIENTS = 2850

interface ReviewCarouselProps {
  reviews: Review[]
  title?: string
  totalReviews?: number
  rating?: number
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating ? 'fill-burgundy text-burgundy' : 'fill-silver/30 text-silver/30'
          }`}
        />
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="h-full w-full shrink-0 border border-silver/30 bg-white p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium text-luxury-black tracking-wider uppercase text-xs">{review.name}</p>
          <p className="text-xs text-silver mt-1">
            {review.location} · {review.date}
          </p>
        </div>
        <Stars rating={review.rating} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-silver">{review.text}</p>
    </div>
  )
}

export default function ReviewCarousel({
  reviews,
  title = 'Customer Reviews',
  totalReviews: _totalReviews,
  rating,
}: ReviewCarouselProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const shownCount = reviews.length
  const avg =
    rating ?? reviews.reduce((s, r) => s + r.rating, 0) / shownCount

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % shownCount) + shownCount) % shownCount)
    },
    [shownCount],
  )

  useEffect(() => {
    if (paused || shownCount <= 1) return
    const timer = setInterval(() => goTo(index + 1), 4000)
    return () => clearInterval(timer)
  }, [index, paused, shownCount, goTo])

  return (
    <section
      className="mt-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl text-luxury-black">{title}</h2>
          <div className="mt-2 flex items-center gap-2">
            <Stars rating={Math.round(avg)} />
            <span className="text-sm font-semibold text-luxury-black">{avg.toFixed(1)} out of 5</span>
            <span className="text-sm text-silver">
              · <strong>{HAPPY_CLIENTS.toLocaleString()}+ happy clients</strong>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous review"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-silver/40 bg-white text-burgundy transition-colors hover:bg-silver/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next review"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-silver/40 bg-white text-burgundy transition-colors hover:bg-silver/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative mt-6 overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {reviews.map((review) => (
            <div key={review.id} className="w-full shrink-0 px-0.5">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-1">
        {reviews.map((review, i) => (
          <button
            key={review.id}
            type="button"
            aria-label={`Go to review ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => goTo(i)}
            className="flex h-11 w-11 items-center justify-center rounded-full"
          >
            <span
              className={`block rounded-full transition-all ${
                i === index ? 'h-2.5 w-6 bg-burgundy' : 'h-2.5 w-2.5 bg-silver/40 hover:bg-burgundy/40'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  )
}