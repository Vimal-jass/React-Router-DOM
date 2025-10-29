import React from "react";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Web Development",
      desc: "We build responsive and high-performance websites tailored for your business needs.",
      icon: "🌐",
    },
    {
      id: 2,
      title: "App Development",
      desc: "Custom mobile apps with smooth UI and scalable backend for Android & iOS.",
      icon: "📱",
    },
    {
      id: 3,
      title: "Software Solutions",
      desc: "End-to-end software systems designed to automate and grow your business efficiently.",
      icon: "💻",
    },
    {
      id: 4,
      title: "Database Management",
      desc: "We provide secure and optimized database solutions with complete maintenance support.",
      icon: "🗄️",
    },
  ];

  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3">
          Our <span className="text-blue-500">Services</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          At <span className="text-blue-400">Jass. Technology</span>, we
          deliver innovative digital services to empower your business growth.
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-gray-900 border border-gray-800 hover:border-blue-500 rounded-2xl p-8 text-center transition duration-300 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h2 className="text-2xl font-semibold mb-2">{service.title}</h2>
            <p className="text-gray-400 text-sm">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
