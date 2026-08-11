import type { Course } from "../data/courses";

interface CoursePriceProps {
  price: Course["price"];
  compact?: boolean;
}

const priceFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function CoursePrice({ price, compact = false }: CoursePriceProps) {
  const discount = Math.round(
    ((price.standard - price.discounted) / price.standard) * 100,
  );

  return (
    <div className={`course-pricing${compact ? " course-pricing-compact" : ""}`}>
      <div className="course-pricing-offer">
        <s>{priceFormatter.format(price.standard)}</s>
        <span>{discount}% off</span>
      </div>
      <strong>{priceFormatter.format(price.discounted)}</strong>
    </div>
  );
}
