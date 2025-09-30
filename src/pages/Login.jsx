import React, { useState } from "react";

const Login = () => {
  const [currentState, setCurrentState] = useState("Sign Up");

  const onSubmitHandler = async (event) => {
    event.preventDefault();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <form
        onSubmit={onSubmitHandler}
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md"
      >
        {/* Title */}
        <div className="text-center mb-6">
          <p className="text-3xl font-bold text-gray-800">{currentState}</p>
          <hr className="mt-2 border-gray-300" />
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          {currentState === "Login" ? null : (
            <input
              type="text"
              placeholder="Name"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Links */}
        <div className="flex items-center justify-between text-sm mt-4">
          <p className="text-indigo-600 cursor-pointer hover:underline">
            Forgot your password?
          </p>
          {currentState === "Login" ? (
            <p
              onClick={() => setCurrentState("Sign Up")}
              className="text-indigo-600 cursor-pointer hover:underline"
            >
              Create Account
            </p>
          ) : (
            <p
              onClick={() => setCurrentState("Login")}
              className="text-indigo-600 cursor-pointer hover:underline"
            >
              Login Here
            </p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="mt-6 w-full py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors"
        >
          {currentState === "Login" ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default Login;
