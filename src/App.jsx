import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Posts from "./pages/Posts";
import About from "./pages/About";
import Offline from "./pages/Offline";
import Toast from "./components/Toast";
import useNetworkStatus from "./hooks/useNetworkStatus";

export default function App() {
  const { isOnline, toast } = useNetworkStatus();

  return (
    <Router>
      <Navbar />
      <div className="bg-gray-50 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/about" element={<About />} />
          <Route path="/offline" element={<Offline />} />
        </Routes>
      </div>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
      />
    </Router>
  );
}
