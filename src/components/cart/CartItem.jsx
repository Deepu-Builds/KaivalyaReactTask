import { formatPrice } from "../../utils/formatPrice";

const CartItem = ({ item, dispatch }) => {
  return (
    <div className="flex items-center justify-between border rounded-xl p-4">
      <div className="flex items-center gap-6">
        <img
          src={item.image}
          alt={item.title}
          className="h-20 w-20 object-contain"
        />

        <div>
          <h2 className="font-medium">{item.title}</h2>
          <p className="font-semibold">
            {formatPrice(item.price)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() =>
            dispatch({
              type: "UPDATE_QUANTITY",
              payload: {
                id: item.id,
                quantity: Math.max(1, item.quantity - 1),
              },
            })
          }
          className="px-3 py-1 border rounded"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() =>
            dispatch({
              type: "UPDATE_QUANTITY",
              payload: {
                id: item.id,
                quantity: item.quantity + 1,
              },
            })
          }
          className="px-3 py-1 border rounded"
        >
          +
        </button>

        <button
          onClick={() =>
            dispatch({
              type: "REMOVE_FROM_CART",
              payload: item.id,
            })
          }
          className="text-red-500 font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;