import Sidenav from "./sidenav";

function Technicians() {

  const services = [
    "Screen Replacement",
    "Battery Replacement",
    "Charging Port Repair",
    "Software & Diagnostics",
    "Water Damage Repair",
  ];

  return (
    <div className="flex min-h-screen">
      
    
      <Sidenav />

    
      <div className="flex-1 bg-gray-50 text-gray-800 p-6">
        
        
        <section className="bg-blue-600 text-white py-10 rounded-lg shadow">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl font-bold">Mobile Repair Technicians</h1>
            <p className="mt-2 text-lg">Experienced & Certified Experts</p>
          </div>
        </section>

        
        <section className="bg-white py-12 mt-8 rounded-lg shadow">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-6">Our Services</h2>
            <ul className="flex flex-wrap justify-center gap-4">
              {services.map((s, i) => (
                <li
                  key={i}
                  className="bg-gray-200 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container mx-auto py-12 mt-8">
          <h2 className="text-3xl font-semibold text-center mb-6">
            Contact A Technician
          </h2>
          <form className="max-w-xl mx-auto space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Describe your issue"
              rows="4"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
            >
              Send Request
            </button>
          </form>
        </section>

      </div>
    </div>
  );
}

export default Technicians;
