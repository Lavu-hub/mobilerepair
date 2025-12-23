import { Link } from "react-router-dom";

function sidenav() {
  return (
    <aside className="w-60 min-h-screen bg-gray-800 text-white p-4">
      <h2 className="text-2xl font-bold mb-6">My Dashboard</h2>
      <nav className="flex flex-col space-y-3">
        <Link to="/" className="hover:bg-gray-700 p-2 rounded">
          Home
        </Link>
        <Link to="/jobcard" className="hover:bg-gray-700 p-2 rounded">
          Job Card
        </Link>
        <Link to="/technicians" className="hover:bg-gray-700 p-2 rounded">
          Technicians
        </Link>
        <Link to="/inventory" className="hover:bg-gray-700 p-2 rounded">
          Inventory / Spare Parts
        </Link>
        <Link to="/customers" className="hover:bg-gray-700 p-2 rounded">
          Customers
        </Link>
        <Link to="/billing" className="hover:bg-gray-700 p-2 rounded">
          Billing
        </Link>
        <Link to="/setting" className="hover:bg-gray-700 p-2 rounded">
          Setting
        </Link>
      </nav>
    </aside>
  );
}

export default sidenav;
