

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-60 h-screen bg-gray-800 text-white p-4">
        <h2 className="text-2xl font-bold mb-6">My Dashboard</h2>
        <nav className="flex flex-col space-y-3">
          <a href="/" className="hover:bg-gray-700 p-2 rounded">Home</a>
          <a href="/phone" className="hover:bg-gray-700 p-2 rounded">Phone</a>
          <a href="/technicians" className="hover:bg-gray-700 p-2 rounded">Technicians</a>
          <a href="/inventory" className="hover:bg-gray-700 p-2 rounded">Inventory / Spare Parts</a>
          <a href="/customers" className="hover:bg-gray-700 p-2 rounded">Customers</a>
          <a href="/billing" className="hover:bg-gray-700 p-2 rounded">Billing</a>
          <a href="/reports" className="hover:bg-gray-700 p-2 rounded">Reports</a>
          <a href="/setting" className="hover:bg-gray-700 p-2 rounded">Setting</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6">
        <h1 className="text-3xl font-semibold mb-4">Dashboard</h1>
        
        {/* Phone component — you can move it up/down as needed */}
        <div className="mb-8">
        
        </div>
        
        <p>Welcome to your dashboard!</p>
      </main>

    </div>
  );
}
