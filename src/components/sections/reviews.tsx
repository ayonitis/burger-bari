const reviews = [
  {
    name: "Nadia R.",
    rating: 5,
    quote: "The beef patty was juicy, and the toasted bun held up to every bite. I’d order the classic again.",
  },
  {
    name: "Rafi H.",
    rating: 5,
    quote: "The chicken stayed crunchy right to the last bite. The creamy sauce was just right with it.",
  },
  {
    name: "Maliha S.",
    rating: 4,
    quote: "The burger combo was plenty for lunch. I even had fries left to share.",
  },
  {
    name: "Tanvir A.",
    rating: 5,
    quote: "We tried a bit of everything. The loaded fries went first, and the lemon mint was great with the burgers.",
  },
];

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-bg py-14 sm:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-2 sm:mb-10">
          <p className="eyebrow">What people say</p>
          <h2 id="reviews-title" className="section-title">Love at first bite.</h2>
          <p className="text-base text-muted">A little love from our BurgerBari community.</p>
          <p className="text-sm text-muted">Fictional demo reviews for illustration.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {reviews.map(({ name, rating, quote }) => (
            <figure key={name} className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
              <div className="flex gap-1 text-lg leading-none">
                <span className="sr-only">{rating} out of 5 stars</span>
                <span aria-hidden="true" className="text-accent">{"★".repeat(rating)}</span>
                <span aria-hidden="true" className="text-muted">{"☆".repeat(5 - rating)}</span>
              </div>
              <blockquote className="text-base leading-relaxed text-muted">
                <p>“{quote}”</p>
              </blockquote>
              <figcaption className="mt-auto pt-1 text-sm font-bold text-ink">{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
