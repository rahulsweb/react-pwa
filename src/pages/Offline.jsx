import React from "react";
import { Link } from "react-router-dom";

export default function Offline() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <h1 className="text-4xl font-bold text-blue-600 mb-3">You’re Offline</h1>
      <p className="text-gray-600 mb-6">
        It seems you don’t have an internet connection right now.<br />
        Don’t worry — you can still browse cached pages you visited before.
      </p>
      <Link
        to="/"
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Go Back Home
      </Link>
    </div>
  );
}
