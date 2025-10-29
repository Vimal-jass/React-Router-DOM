import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-16 flex flex-col items-center">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3">
          About <span className="text-blue-500">Us</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Learn more about <span className="text-blue-400">Jass. Technology</span> — 
          who we are, what we do, and why we do it.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl grid md:grid-cols-2 gap-10 items-center">
        {/* Left Section - Image / Illustration */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600"
            alt="Team working together"
            className="rounded-2xl shadow-lg shadow-blue-500/20 hover:scale-105 transition duration-500"
          />
        </div>

        {/* Right Section - Text */}
        <div>
          <h2 className="text-3xl font-semibold mb-4">
            Empowering Innovation Through Technology 🚀
          </h2>
          <p className="text-gray-400 mb-5 leading-relaxed">
            At <span className="text-blue-400 font-medium">Jass. Technology</span>, 
            we are passionate about building modern digital experiences. 
            From responsive web applications to intelligent systems, 
            we help businesses transform their ideas into impactful solutions.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Our mission is simple — 
            to combine <span className="text-blue-400">creativity</span> and 
            <span className="text-blue-400"> technology</span> to deliver 
            solutions that truly make a difference. We believe in clean design, 
            scalable code, and meaningful innovation.
          </p>

          <button className="mt-6 bg-blue-600 hover:bg-blue-700 transition duration-300 px-6 py-3 rounded-lg font-medium">
            Learn More
          </button>
        </div>
      </div>

      {/* Stats / Highlights */}
      <div className="grid sm:grid-cols-3 gap-8 text-center mt-16 max-w-4xl">
        <div>
          <h3 className="text-4xl font-bold text-blue-500">50+</h3>
          <p className="text-gray-400">Projects Completed</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-500">20+</h3>
          <p className="text-gray-400">Happy Clients</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-500">5+</h3>
          <p className="text-gray-400">Years of Experience</p>
        </div>
      </div>
    </section>
  );
};

export default About;
