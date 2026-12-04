
import React, { useState } from "react";
import axios from "axios";

import { SlAnchor } from "react-icons/sl";
import { GiBoilingBubbles, GiLighthouse } from "react-icons/gi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Contact = () => {
  const initialFormData = {
    name: "",
    email: "",
    contact: "",
    description: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit Contact Form API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/contact",
        formData
      );

      console.log("API Response:", response.data);

      if (response.data.success) {
        alert(response.data.message);
        setFormData(initialFormData);
      } else {
        alert(response.data.message || "Form submission failed.");
      }

    } catch (error) {
      console.log("Full Error:", error);
      console.log("Error Response:", error.response?.data);
      console.log("Status Code:", error.response?.status);

      alert(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#2a4862] text-white px-5 py-8 sm:px-8 md:px-12 lg:px-24">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <header className="flex justify-between items-center pb-16">

          <svg className="absolute">
            <filter id="text-wave">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.04"
                numOctaves="2"
                seed="2"
              >
                <animate
                  attributeName="baseFrequency"
                  values="0.015 0.04; 0.03 0.02; 0.015 0.04"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </feTurbulence>

              <feDisplacementMap
                in="SourceGraphic"
                scale="6"
              />
            </filter>
          </svg>

          <div className="flex gap-8 w-full wave-icon">
            <SlAnchor className="text-2xl sm:text-3xl" />
            <GiBoilingBubbles className="text-2xl sm:text-3xl" />
            <GiLighthouse className="text-2xl sm:text-3xl" />
          </div>

          <button
            type="button"
            aria-label="Open menu"
            className="text-3xl hover:text-[#f5dfb5] transition"
          >
            ☰
          </button>

        </header>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 md:gap-10">

          {/* Left Section */}
          <div className="flex flex-col justify-between">

            <h1 className="wave-heading">
              <span>Tell us about your </span>
              <span>project and find out how </span>
              <span>we can help your business </span>
              grow
            </h1>

            {/* Office and Social Links */}
            <div className="mt-16 md:mt-24 wave-main">

              <h3 className="font-bold uppercase text-lg mb-3">
                Our Office
              </h3>

              <p className="text-gray-300 uppercase tracking-wide">
                Delhi, India
              </p>

              <div className="flex gap-5 mt-8">

                <Link
                  to="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center text-xl hover:bg-[#f5dfb5] transition"
                >
                  <FaFacebookF />
                </Link>

                <Link
                  to="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center text-xl hover:bg-[#f5dfb5] transition"
                >
                  <FaInstagram />
                </Link>

                <Link
                  to="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center text-xl hover:bg-[#f5dfb5] transition"
                >
                  <FaLinkedinIn />
                </Link>

              </div>
            </div>

          </div>

          {/* Right Section - Contact Form */}
          <div className="md:pl-10 lg:pl-16">

            <form
              onSubmit={handleSubmit}
              className="space-y-7"
            >

              {/* Name */}
              <div>
                <label className="block text-sm font-bold uppercase mb-3">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="YOUR FULL NAME"
                  required
                  className="w-full bg-[#e9e5d9] text-black font-semibold px-2 py-2 outline-none focus:ring-2 focus:ring-[#f5dfb5]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold uppercase mb-3">
                  Email ID
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="YOU@EXAMPLE.COM"
                  required
                  className="w-full bg-[#e9e5d9] text-black font-semibold px-2 py-2 outline-none focus:ring-2 focus:ring-[#f5dfb5]"
                />
              </div>

              {/* Contact */}
              <div>
                <label className="block text-sm font-bold uppercase mb-3">
                  Contact Number
                </label>

                <input
                  type="tel"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full bg-[#e9e5d9] text-black font-semibold px-2 py-2 outline-none focus:ring-2 focus:ring-[#f5dfb5]"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold uppercase mb-3">
                  Describe Your Project
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell us about your brand, what you need..."
                  rows={6}
                  required
                  className="w-full bg-[#e9e5d9] text-black font-semibold px-2 py-2 outline-none resize-none focus:ring-2 focus:ring-[#f5dfb5]"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-700 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-10 py-4 uppercase font-bold tracking-widest transition duration-300"
                >
                  {loading ? "Submitting..." : "Submit"}
                </button>

              </div>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
