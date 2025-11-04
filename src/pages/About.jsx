import React from "react";

export default function About() {
  return (
    <div className="pt-20 text-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-2">About</h1>
      <p className="text-gray-600 max-w-md mx-auto">
        This is a sample React PWA built with Vite, Tailwind, and Workbox.
        It demonstrates offline caching and multiple views.
      </p>
    </div>
  );
}
