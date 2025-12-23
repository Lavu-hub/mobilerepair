import { useState } from "react";
import Sidenav from "./sidenav";

export default function BillingPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");

  const addItem = (e) => {
    e.preventDefault();
    if (!name || !price || !qty) return;

    setItems([
      ...items,
      {
        id: Date.now(),
        name,
        price: parseFloat(price),
        qty: parseInt(qty),
      },
    ]);
    setName("");
    setPrice("");
    setQty("");
  };

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <>
      <div className="flex min-h-screen bg-gray-50 text-gray-800">
        <Sidenav />

    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
        </div>
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
        🧾 Billing Page
      </h1>

      {/* Add Item Form */}
      <form
        onSubmit={addItem}
        className="bg-white p-4 rounded-md shadow-md mb-6"
      >
        <h2 className="text-xl font-semibold mb-4">Add Charge</h2>

        <div className="grid grid-cols-3 gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Item/Service"
            className="border border-gray-300 rounded px-3 py-2"
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            className="border border-gray-300 rounded px-3 py-2"
          />

          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder="Qty"
            className="border border-gray-300 rounded px-3 py-2"
          />

          <button
            type="submit"
            className="col-span-3 bg-indigo-500 text-white py-2 rounded hover:bg-indigo-600 transition"
          >
            Add to Bill
          </button>
        </div>
      </form>

      {/* Billing Table */}
      <div className="bg-white p-4 rounded-md shadow-md">
        <h2 className="text-xl font-semibold mb-4">Bill Items</h2>

        {items.length === 0 ? (
          <p className="text-gray-500 italic">No items added yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-3 py-2 text-left">Item</th>
                <th className="px-3 py-2 text-left">Price</th>
                <th className="px-3 py-2 text-left">Qty</th>
                <th className="px-3 py-2 text-left">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="border px-3 py-2">{item.name}</td>
                  <td className="border px-3 py-2">
                    ₹{item.price.toFixed(2)}
                  </td>
                  <td className="border px-3 py-2">{item.qty}</td>
                  <td className="border px-3 py-2">
                    ₹{(item.price * item.qty).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Total */}
        <div className="text-right mt-4 font-bold text-lg">
          Total: ₹{totalAmount.toFixed(2)}
        </div>
      </div>
    </div>
    </>
  );
}
