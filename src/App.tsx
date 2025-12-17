import React from "react";
import { Routes, Route, Link } from "react-router-dom";


// import Home from "./pages/Home";
// import History from "./pages/History";
// import Settings from "./pages/Settings";

export default function App() {
 
  
  // const { usastate };
  // const dark = state.dark;

  return (
    <div>
      <div className="min-h-screen md:mx-100 border relative">
        <div>
          <h1 className="absolute text-2xl font-bold bg-rose-600 p-3 w-full text-center uppercase">Budget Tracker</h1>
        </div>
        <nav className="absolute p-3 flex justify-around items-center bottom-0 left-0 right-0 bg-rose-600 w-full text-xl">   
            <Link to="/" className=" font-bold uppercase">History</Link>
            <Link to="/history" className=" font-bold uppercase">Home</Link>
            <Link to="/settings" className=" font-bold uppercase">Settings</Link>
          
        </nav>

        <main className="max-w-md mx-auto p-4 ">
          {/* <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
          </Routes> */}
        </main>
      </div>
    </div>
  );
}
