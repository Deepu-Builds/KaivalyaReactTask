import { formatPrice } from "../../utils/formatPrice";

const OrderSummary = ({ cart, totalAmount, buttonLabel, onButtonClick }) => {
  return (
    <div className="border rounded-xl p-6 h-fit">
      <h2 className="text-xl font-semibold mb-6">
        Order Summary
      </h2>

      {cart.map((item) => (
        <div key={item.id} className="flex justify-between mb-2">
          <span>
            {item.title.slice(0, 20)}... × {item.quantity}
          </span>
          <span>
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
      ))}

      <hr className="my-4" />

      <div className="flex justify-between font-bold">
        <span>Total</span>
        <span>{formatPrice(totalAmount)}</span>
      </div>

      {buttonLabel && (
        <button
          onClick={onButtonClick}
          className="w-full bg-black text-white py-3 rounded mt-6"
        >
          {buttonLabel}
        </button>
      )}
    </div>
  );
};

export default OrderSummary;