import type { CartItem } from "../types";
import { useCart } from "../context/cart-context";

interface CartItemProps {
  item: CartItem;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart } = useCart();
  return (
    <div className={"flex flex-col space-y-4"}>
      <div className={"flex justify-between items-center"}>
        <div className={"flex flex-col gap-3"}>
          <h1 className={"font-semibold"}>{item.name}</h1>

          <span className={"flex items-center space-x-4"}>
            <p className={"text-[#C73A0F]"}>{item.quantity} x</p>

            <p>@ ${item.price.toFixed(2)}</p>

            <p className={"font-semibold"}>
              ${(item.quantity * item.price).toFixed(2)}
            </p>
          </span>
        </div>
        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          aria-label={`Remove ${item.name} from cart`}
        >
          <img
            src={"/images/icon-remove-item.svg"}
            alt={"remove-item"}
            className={"w-6 h-6 border border-input rounded-full p-1"}
          />
          <span className="sr-only">Remove item</span>
        </button>
      </div>

      <hr className={"text-[#F5EEEC] w-full"} />
    </div>
  );
}
