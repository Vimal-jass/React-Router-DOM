import React from "react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-16 flex flex-col items-center justify-center">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3">
          Contact <span className="text-blue-500">Us</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Have a question or want to start a project with{" "}
          <span className="text-blue-400">Jass. Technology</span>?  
          We'd love to hear from you.
        </p>
      </div>

      {/* Contact Form */}
      <form className="bg-gray-900 p-8 rounded-2xl shadow-lg w-full max-w-lg border border-gray-800 hover:border-blue-500 transition duration-300">
        <div className="mb-5">
          <label className="block text-gray-300 mb-2">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-300 mb-2">Your Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-300 mb-2">Message</label>
          <textarea
            rows="5"
            placeholder="Write your message..."
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition duration-300 py-3 rounded-lg font-semibold"
        >
          Send Message
        </button>
      </form>

      {/* Contact Info */}
      <div className="text-center mt-12 text-gray-400">
        <p>📍 Bhopal, India</p>
        <p>📧 contact@jasstechnology.com</p>
        <p>📞 +91 98765 43210</p>
      </div>
    </section>
  );
};

export default Contact;
