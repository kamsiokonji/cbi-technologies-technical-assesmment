import { useCart } from "../context/cart-context";

export default function Header() {
  const { totalItems } = useCart();
  return (
    <div className="flex justify-between items-center sticky top-0 z-30 border-b border-[#260f08] h-16 p-6 bg-white">
      <h1 className="text-3xl font-bold">Desserts</h1>
      <button className="flex items-center gap-2">
        <img src="/images/icon-add-to-cart.svg" alt="logo" className="size-8" />
        <h2 className="text-lg text-[#C73A0F] font-semibold">{totalItems}</h2>
      </button>
    </div>
  );
}
