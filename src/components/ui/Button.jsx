const Button = ({ children, onClick, fullWidth }) => {
  return (
    <button
      onClick={onClick}
      className={`${
        fullWidth ? "w-full" : ""
      } bg-black text-white py-3 px-6 rounded-xl 
      hover:bg-gray-900 transition duration-300 font-medium`}
    >
      {children}
    </button>
  );
};

export default Button;