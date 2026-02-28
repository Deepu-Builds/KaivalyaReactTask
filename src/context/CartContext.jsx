import { createContext, useReducer } from "react";
import { cartReducer, initialState } from "../reducer/cartReducer";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const totalAmount = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        dispatch,
        totalAmount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};