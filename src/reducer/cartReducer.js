export const initialState = {
  cart: JSON.parse(localStorage.getItem("cart")) || []
};

export const cartReducer = (state, action) => {
  switch (action.type) {

    case "ADD_TO_CART": {
      const existingItem = state.cart.find(
        item => item.id === action.payload.id
      );

      let updatedCart;

      if (existingItem) {
        updatedCart = state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        updatedCart = [...state.cart, action.payload];
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return { ...state, cart: updatedCart };
    }

    case "REMOVE_FROM_CART": {
      const updatedCart = state.cart.filter(
        item => item.id !== action.payload
      );

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return { ...state, cart: updatedCart };
    }

    case "UPDATE_QUANTITY": {
      const updatedCart = state.cart.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return { ...state, cart: updatedCart };
    }

    case "CLEAR_CART": {
      localStorage.removeItem("cart");
      return { ...state, cart: [] };
    }

    default:
      return state;
  }
};