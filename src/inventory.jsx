import Sidenav from "./sidenav";

function Inventory() {
  const spareParts = [
    {
      id: 1,
      name: "iPhone Screen",
      category: "Display",
      price: "₹1200",
      img: "https://via.placeholder.com/150",
    },
    {
      id: 2,
      name: "Battery – Samsung",
      category: "Battery",
      price: "₹900",
      img: "https://via.placeholder.com/150",
    },
    {
      id: 3,
      name: "Charging Port",
      category: "Connector",
      price: "₹500",
      img: "https://via.placeholder.com/150",
    },
    {
      id: 4,
      name: "Back Cover – iPhone",
      category: "Body",
      price: "₹700",
      img: "https://via.placeholder.com/150",
    },
    {
      id: 5,
      name: "Flex Cable",
      category: "Connector",
      price: "₹300",
      img: "https://via.placeholder.com/150",
    },
    {
      id: 6,
      name: "Speaker Module",
      category: "Audio",
      price: "₹450",
      img: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800">

    
      <Sidenav />

      
      <div className="flex-1 p-6">


        <section className="bg-blue-600 text-white py-10 rounded-lg shadow-md text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            Spare Parts Inventory
          </h1>
          <p className="mt-2 text-lg">
            Manage your parts & stock efficiently
          </p>
        </section>

    
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <input
            type="text"
            placeholder="Search parts..."
            className="w-full md:w-1/2 border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition">
            + Add New Part
          </button>
        </div>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {spareParts.map((part) => (
            <div
              key={part.id}
              className="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition"
            >
              <img
                src={part.img}
                alt={part.name}
                className="w-full h-36 object-cover rounded-md mb-4"
              />
              <h3 className="text-xl font-semibold">{part.name}</h3>
              <p className="text-sm text-gray-500">{part.category}</p>
              <p className="font-bold text-blue-600 mt-2">{part.price}</p>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                View / Edit
              </button>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}

export default Inventory;
