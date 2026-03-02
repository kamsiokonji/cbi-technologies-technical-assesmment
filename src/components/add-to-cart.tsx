import { useCart } from "../context/cart-context";
import type { Product } from "../types";

interface AddToCartProps {
  product: Product;
  className?: string;
}

export default function AddToCart({ className, product }: AddToCartProps) {
  const { addToCart, updateQuantity, cart } = useCart();
  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleIncrease = () => {
    if (quantity === 0) {
      addToCart(product);
    } else {
      updateQuantity(product.id, quantity + 1);
    }
  };

  const handleDecrease = () => {
    updateQuantity(product.id, quantity - 1);
  };

  return (
    <div className={`flex justify-center ${className}`}>
      {quantity === 0 ? (
        <button
          className="bg-[#fcf9f7] rounded-full font-semibold p-3 flex items-center justify-center gap-2 border border-gray-300 hover:text-[#C73A0F] hover:border-[#C73A0F]"
          onClick={handleIncrease}
          type="button"
        >
          <img
            src="/images/icon-add-to-cart.svg"
            alt="add-to-cart"
            className="size-6"
          />
          <h1>Add to Cart</h1>
        </button>
      ) : (
        <div className="text-md rounded-4xl font-semibold p-3 bg-[#C73A0F] flex items-center justify-center gap-2">
          <button onClick={handleDecrease} type="button">
            <img
              src={"/images/icon-decrement-quantity.svg"}
              alt="minus"
              className={"border border-white rounded-full size-6 p-1"}
            />
          </button>

          <span className="text-lg font-semibold text-white">{quantity}</span>

          <button onClick={handleIncrease} type="button">
            <img
              src={"/images/icon-increment-quantity.svg"}
              alt="plus"
              className={"border border-white rounded-full p-1 size-6"}
            />
          </button>
        </div>
      )}
    </div>
  );
}
