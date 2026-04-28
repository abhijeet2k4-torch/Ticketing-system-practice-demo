import Login from "./loginandsignup/login";
import Signup from "./loginandsignup/signup";
import { useState } from "react";

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      
      <h1 className="text-2xl font-bold mb-4">WELCOME</h1>

      <div className="bg-white p-6 rounded-xl shadow-md w-80">
        
        <div className="flex gap-1 mb-4">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 ${isLogin ? 'bg-blue-500 text-white' : 'bg-gray-300'} py-2 rounded-lg`}
          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 ${!isLogin ? 'bg-blue-500 text-white' : 'bg-gray-300'} py-2 rounded-lg`}
          >
            Sign Up
          </button>
        </div>

        {isLogin ? <Login /> : <Signup />}
      </div>
    </div>
  );
}