import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-6 py-16">
      <h1 className="text-5xl font-bold text-blue-400 mb-6 tracking-wide">
        About Us 💡
      </h1>

      <p className="text-gray-300 max-w-3xl text-center text-lg leading-relaxed">
        Welcome to <span className="text-blue-400 font-semibold">MyBrand</span> —  
        where innovation meets creativity. We are a passionate team of developers,  
        designers, and creators who believe in building meaningful digital experiences.  
        Our mission is to deliver powerful, user-friendly, and visually stunning web  
        solutions that help brands stand out in today’s competitive world.
      </p>

      <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-5xl">
        <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">🚀 Our Vision</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            To become a trusted global leader in digital innovation, helping businesses  
            unlock their full potential through technology and creativity.
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">💻 What We Do</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            We design and develop responsive websites, web apps, and modern UI/UX  
            interfaces that are fast, scalable, and beautifully functional.
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">🤝 Our Promise</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            We believe in transparency, commitment, and quality — ensuring that every  
            project we deliver exceeds expectations and leaves a lasting impact.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
