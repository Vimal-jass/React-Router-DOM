import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-5xl font-bold mb-8 text-blue-400 tracking-wide">
        Contact Us 📬
      </h1>

      <p className="text-gray-300 text-lg mb-10 max-w-2xl text-center">
        Have questions or want to work with us? Fill out the form below — we’ll
        get back to you as soon as possible.
      </p>

      <form className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5">
        <div>
          <label className="block mb-2 text-sm font-semibold">Name</label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full px-4 py-2 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-semibold">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-2 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-semibold">Message</label>
          <textarea
            rows="4"
            placeholder="Write your message..."
            className="w-full px-4 py-2 rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-md text-lg font-semibold transition duration-200"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
