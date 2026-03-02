import { useCart } from "../context/cart-context";
import Modal from "./modal";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export default function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  const { cart, totalPrice, clearCart } = useCart();

  const handleNewOrder = () => {
    clearCart();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-6">
          <img
            src={"/images/icon-order-confirmed.svg"}
            alt="order-confirmed"
            className="size-12"
          />

          <div className="flex flex-col gap-3">
            <h1 className="text-3xl font-bold">Order Confirmed</h1>
            <p>We hope you enjoy your food!</p>
          </div>
        </div>

        <div className={"bg-[#fcf8f6] rounded-xl p-6 flex flex-col gap-5"}>
          {cart &&
            cart.length > 0 &&
            cart.map((item) => (
              <div key={item.id} className={"flex flex-col space-y-4"}>
                <div className={"flex justify-between items-center"}>
                  <div className={"flex flex-row items-center space-x-4"}>
                    <img
                      src={item.image.thumbnail}
                      alt="image-thumbnail"
                      className={"w-14 h-14 rounded-md"}
                    />

                    <div className={"flex flex-col space-y-2"}>
                      <h2 className={"font-semibold "}>{item.name}</h2>

                      <span className={"flex items-center space-x-4"}>
                        <p className={"text-destructive"}>{item.quantity}x</p>

                        <p className={"text-primary-foreground"}>
                          @ ${item.price.toFixed(2)}
                        </p>
                      </span>
                    </div>
                  </div>

                  <p className={" font-semibold"}>
                    ${(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>

                <hr className={"text-[#F5EEEC] w-full"} />
              </div>
            ))}

          <div className={"flex justify-between items-center"}>
            <h2 className={"text-[14px] text-primary-foreground"}>
              Order Total
            </h2>
            <h2 className={"text-[24px] font-bold "}>
              ${totalPrice.toFixed(2)}
            </h2>
          </div>
        </div>

        <button
          className="text-md rounded-full text-white p-3 bg-[#C73A0F]"
          onClick={handleNewOrder}
          type="button"
        >
          Start New Order
        </button>
      </div>
    </Modal>
  );
}
