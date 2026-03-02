import { useCart } from "../context/cart-context";
import type { Product } from "../types";
import AddToCart from "./add-to-cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isInCart } = useCart();
  return (
    <div className="flex flex-col space-y-2">
      <div className="relative">
        <picture>
          <source srcSet={product.image.desktop} media="(min-width: 1024px)" />
          <source srcSet={product.image.tablet} media="(min-width: 768px)" />
          <source srcSet={product.image.mobile} media="(max-width: 767px)" />
          <img
            src={product.image.desktop}
            alt={product.name}
            className={`h-64 w-full object-cover object-center rounded-lg ${
              isInCart(product.id) ? "border-2 border-[#C73A0F]" : ""
            }`}
          />
        </picture>

        <AddToCart
          className="relative bottom-7"
          key={product.id}
          product={product}
        />
      </div>

      <div className="flex flex-col">
        <h1 className="text-[#C73A0F] text-lg">{product.category}</h1>

        <h2 className="font-semibold text-xl">{product.name}</h2>

        <h2 className="text-[#C73A0F] font-semibold text-lg">
          ${product.price.toFixed(2)}
        </h2>
      </div>
    </div>
  );
}
