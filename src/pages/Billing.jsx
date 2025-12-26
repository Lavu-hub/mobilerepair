import { useState } from "react";
import Sidenav from "../components/layout/Sidenav";

/**
 * Billing Page
 * Simple billing interface to add charges and calculate total
 */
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
    <div className="flex min-h-screen bg-slate-50">
      <Sidenav />
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Billing</h1>
          <p className="text-slate-600 mb-8">
            Create invoices for completed repairs.
          </p>

          <form
            onSubmit={addItem}
            className="bg-white p-6 rounded-lg shadow-md mb-6"
          >
            <h2 className="text-lg font-semibold mb-4">Add Charge</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Item/Service"
                className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Price (₹)"
                className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="Quantity"
                className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition"
            >
              Add to Bill
            </button>
          </form>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold mb-4">Bill Items</h2>

            {items.length === 0 ? (
              <p className="text-slate-500 italic">No items added yet.</p>
            ) : (
              <>
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b">
                    <tr>
                      <th className="px-3 py-2 text-left">Item</th>
                      <th className="px-3 py-2 text-left">Price</th>
                      <th className="px-3 py-2 text-left">Qty</th>
                      <th className="px-3 py-2 text-left">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-3 py-2">{item.name}</td>
                        <td className="px-3 py-2">₹{item.price.toFixed(2)}</td>
                        <td className="px-3 py-2">{item.qty}</td>
                        <td className="px-3 py-2">
                          ₹{(item.price * item.qty).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="text-right mt-4 font-bold text-lg border-t pt-4">
                  Total: ₹{totalAmount.toFixed(2)}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
