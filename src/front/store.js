export const initialStore = () => {
  const savedCart = localStorage.getItem("cart");
  const savedUser = localStorage.getItem("user");
  const savedToken = localStorage.getItem("token");
  return {
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      },
    ],
    user: savedUser ? JSON.parse(savedUser) : null,
    token: savedToken || null,
    todos: [
      { id: 1, title: "Make the bed", background: null },
      { id: 2, title: "Do my homework", background: null },
    ],
    cart: savedCart ? JSON.parse(savedCart) : [],
  };
};

export default function storeReducer(store, action = {}) {
  let updateStore;

  switch (action.type) {
    case "set_hello":
      return {
        ...store,
        message: action.payload,
      };

    case "login":
      localStorage.setItem("user", JSON.stringify(action.payload.user));
      localStorage.setItem("token", action.payload.token);
      return {
        ...store,
        user: action.payload.user,
        token: action.payload.token,
      };

    case "logout":
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      return {
        ...store,
        user: null,
        token: null,
      };

    case "add_task":
      const { id, color } = action.payload;

      return {
        ...store,
        todos: store.todos.map((todo) =>
          todo.id === id ? { ...todo, background: color } : todo,
        ),
      };

    case 'add_to_cart': {
      const itemExists = store.cart.find(item => item.id === action.payload.id);
      let newCart;

      if (itemExists) {
        newCart = store.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      } else {
        newCart = [...store.cart, { ...action.payload, quantity: 1 }];
      }

      // Guardamos ANTES de retornar para asegurar que los datos existan
      localStorage.setItem("cart", JSON.stringify(newCart));
      
      return {
        ...store,
        cart: newCart
      };
    };

   case 'remove_from_cart': {
      const itemToRemove = store.cart.find(item => item.id === action.payload);
      let newCart;

      if (itemToRemove && itemToRemove.quantity > 1) {
        newCart = store.cart.map(item =>
          item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
        );
      } else {
        newCart = store.cart.filter(item => item.id !== action.payload);
      }

      localStorage.setItem("cart", JSON.stringify(newCart));

      return {
        ...store,
        cart: newCart
      };
    };

    case "clear_cart":
    return {
        ...store,
        cart: [] // Esto vacía el arreglo al terminar el pago
    };

    default:
      throw Error("Unknown action."); //return store;
  }
}
