import { useState } from "react";
import { useCart } from "../context/cart-context";
import CartItem from "./cart-item";
import SuccessModal from "./success-modal";

export default function Cart() {
  const { cart, totalPrice } = useCart();
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  return (
    <>
      <div className="rounded-xl border bg-white shadow space-y-4 border-none p-6">
        <h1 className="text-[#C73A0F] text-2xl font-bold">Your Cart</h1>

        {cart.length > 0 ? (
          <div className={"flex flex-col space-y-4"}>
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <div className={"flex justify-between items-center"}>
              <h2>Order Total</h2>
              <h3 className={"text-lg font-bold"}>${totalPrice.toFixed(2)}</h3>
            </div>

            <button
              className="bg-[#C73A0F] text-white p-4 w-full rounded-full mt-4"
              type="button"
              onClick={() => setIsSuccessModalOpen(true)}
            >
              Confirm Order
            </button>
          </div>
        ) : (
          <div className={"flex flex-col justify-center items-center p-4"}>
            <img
              src={"/images/illustration-empty-cart.svg"}
              alt={"empty-cart"}
              className={"size-32"}
            />
            <h2 className={"text-lg font-semibold text-center"}>
              Your added items will appear here
            </h2>
          </div>
        )}
      </div>

      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </>
  );
}
