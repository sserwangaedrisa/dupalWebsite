import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button";

export default function NotFound() {
  return (
    <div className="paper-texture flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
      <p className="font-heading text-7xl font-semibold text-gold">404</p>
      <h1 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-forest">
        This page doesn't exist
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
        The board you're looking for may have moved. Browse the catalogue or
        head back home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className={buttonVariants({})}
          data-testid="notfound-home-link"
        >
          Back to home
        </Link>
        <Link
          to="/products"
          className={buttonVariants({ variant: "outline" })}
          data-testid="notfound-products-link"
        >
          Browse products
        </Link>
      </div>
    </div>
  );
}
