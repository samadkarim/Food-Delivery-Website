import { useState } from "react";

export default function SignIn({ onClose }) {
  const [email, setEmail] = useState("");      // state for email
  const [password, setPassword] = useState(""); // state for password

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`); // this will show the correct values
    onClose();
  };

  return (
    <div className="w-80 bg-white rounded-xl shadow-lg p-6 relative">
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 font-bold"
      >
        ×
      </button>

      <h2 className="text-xl font-semibold mb-4 text-gray-800">Login to Swiggy</h2>

      <form className="space-y-4" onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}                     // controlled input
          onChange={(e) => setEmail(e.target.value)} // update state on typing
          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}                   // controlled input
          onChange={(e) => setPassword(e.target.value)} // update state on typing
          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
          required
        />

        <button 
          type="submit"
          className="w-full cursor-pointer bg-[#ff5200] text-white py-3 rounded-lg font-medium hover:brightness-90"
        >
          Login
        </button>
      </form>
    </div>
  );
}
