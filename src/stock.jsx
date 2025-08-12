import React, { useRef, useState, useEffect } from 'react';

const Stock = () => {
  const item = useRef(null);
  const quantity = useRef(null);

  // Initialize stock state from localStorage or as an empty object
  const [stock, setStock] = useState(() => {
    const savedStock = localStorage.getItem('stock');
    return savedStock ? JSON.parse(savedStock) : {};
  });

  // Save stock to localStorage whenever it updates
  useEffect(() => {
    localStorage.setItem('stock', JSON.stringify(stock));
  }, [stock]);

  const additem = (e) => {
    e.preventDefault();
    if (!item.current || !quantity.current) {
      alert("Please fill out both item and quantity.");
      return;
    }

    const itemName = item.current.value.trim();
    const itemQuantity = parseInt(quantity.current.value);
    if (!itemName || isNaN(itemQuantity)) {
      alert("Please enter valid item name and quantity.");
      return;
    }

    const newstock = { ...stock };
    if (newstock[itemName]) {
      newstock[itemName] += itemQuantity;
    } else {
      newstock[itemName] = itemQuantity;
    }
    setStock(newstock);
    item.current.value = '';
    quantity.current.value = '';
  };

  const deleteItem = (itemName) => {
    const newstock = { ...stock };
    delete newstock[itemName];
    setStock(newstock);
  };

  return (
    <div className="bg-blue-100 p-6">
      <div className="w-content max-w-lg bg-white rounded-lg shadow-lg p-8 mx-auto">
        <h1 className="text-center text-2xl font-bold mb-6 text-blue-600">Record Your Stock Here</h1>
        <form onSubmit={additem} className="flex flex-col gap-4 mb-6">
          <input
            type="text"
            placeholder="Item"
            ref={item}
            className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="number"
            placeholder="Quantity"
            ref={quantity}
            className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
          >
            Add Item
          </button>
        </form>
        <div>
          <table className="min-w-full bg-white rounded shadow-md">
            <thead className="bg-gray-200">
              <tr>
                <th className="py-2 px-4 text-left">Item</th>
                <th className="py-2 px-4 text-left">Quantity</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(stock).map(([itemName, itemQuantity]) => (
                <tr key={itemName} className="border-t">
                  <td className="py-2 px-4">{itemName}</td>
                  <td className="py-2 px-4">{itemQuantity}</td>
                  <td className="py-2 px-4">
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
                      type="button"
                      onClick={() => deleteItem(itemName)}
                    >
                      Delete Item
                    </button>
                  </td>
                </tr>
              ))}
              {Object.keys(stock).length === 0 && (
                <tr>
                  <td colSpan={3} className="py-4 px-4 text-center text-gray-400">
                    No items in stock.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Stock;