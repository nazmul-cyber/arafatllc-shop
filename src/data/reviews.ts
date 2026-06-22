export interface Review {
  id: string
  productId?: string
  name: string
  location: string
  rating: number
  date: string
  text: string
}

export const storeReviews: Review[] = [
  {
    id: 'a1',
    name: 'Robert M.',
    location: 'Cheyenne, WY',
    rating: 5,
    date: 'March 2026',
    text: 'The Oxford dress shoes are exceptional — impeccable stitching and a rich patina that only gets better with wear. True craftsmanship.',
  },
  {
    id: 'a2',
    name: 'David K.',
    location: 'Dallas, TX',
    rating: 5,
    date: 'February 2026',
    text: 'Executive Briefcase is the finest I\'ve owned. Full-grain leather, solid brass hardware, and a laptop sleeve that fits perfectly.',
  },
  {
    id: 'a3',
    name: 'Thomas W.',
    location: 'New York, NY',
    rating: 4,
    date: 'January 2026',
    text: 'Bifold wallet leather is buttery soft and ages beautifully. Took a week to break in but now it\'s my daily carry. Worth every penny.',
  },
  {
    id: 'a4',
    name: 'Andrew S.',
    location: 'Denver, CO',
    rating: 5,
    date: 'December 2025',
    text: 'Heritage leather strap watch pairs perfectly with the hand-stitched belt. Arafat LLC understands timeless gentleman\'s style.',
  },
]

export function getReviewsForProduct(productId: string): Review[] {
  return storeReviews.map((r, i) => ({
    ...r,
    id: `${productId}-${i}`,
    productId,
  }))
}