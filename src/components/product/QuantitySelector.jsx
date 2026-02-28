const QuantitySelector = ({ quantity, setQuantity }) => {
  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
        className="px-3 py-1 border rounded"
      >
        -
      </button>

      <span>{quantity}</span>

      <button
        onClick={() => setQuantity(prev => prev + 1)}
        className="px-3 py-1 border rounded"
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;