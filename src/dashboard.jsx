
import Sidenav from "./sidenav";
export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidenav />
    
      <main className="flex-grow p-6">
        <h1 className="text-3xl font-semibold mb-4">Dashboard</h1>
        
      
        <div className="mb-8">
        
        </div>
        
        <p>Welcome to your dashboard!</p>
      </main>

    </div>
  );
}
