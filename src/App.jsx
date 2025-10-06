import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    username: "",
    city: "",
    favoriteColor: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-80 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-semibold text-center mb-4 text-gray-700">
          Controlled Form Demo
        </h1>

        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
          className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="City"
          className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          name="favoriteColor"
          value={formData.favoriteColor}
          onChange={handleChange}
          placeholder="Favorite Color"
          className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="mt-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg p-2 transition duration-200"
        >
          Submit
        </button>
      </form>

      {/* Live display */}
      <div className="mt-6 bg-white p-6 shadow-md rounded-2xl w-80 text-gray-700">
        <h2 className="text-xl font-medium mb-2 text-center text-gray-800">
          Live Preview
        </h2>
        <p><strong>Username:</strong> {formData.username || "—"}</p>
        <p><strong>City:</strong> {formData.city || "—"}</p>
        <p><strong>Favorite Color:</strong> {formData.favoriteColor || "—"}</p>
      </div>
    </div>
  );
}

export default App;


