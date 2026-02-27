"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert("Message envoyé !");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Me contacter
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Votre email"
          className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Votre message"
          className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-rose-400 text-white py-3 rounded-xl shadow-md hover:bg-rose-500 transition"
        >
          Envoyer
        </button>

      </form>
    </div>
  );
}