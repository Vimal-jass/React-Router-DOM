import React from "react";

const Courses = () => {
  const courseList = [
    {
      id: 1,
      name: "Full Stack Web Development",
      desc: "Learn HTML, CSS, JS, React, Node, and MongoDB from scratch.",
      price: "₹4,999",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600",
    },
    {
      id: 2,
      name: "Frontend with React",
      desc: "Master modern frontend development using React and Tailwind CSS.",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600",
    },
    {
      id: 3,
      name: "Backend with Node.js",
      desc: "Build powerful APIs and learn server-side logic using Node & Express.",
      price: "₹3,499",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600",
    },
    {
      id: 4,
      name: "UI/UX Design Basics",
      desc: "Understand design thinking, Figma tools, and create amazing UI designs.",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1606326608693-1bcd4df7f7da?w=600",
    },
  ];

  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">
        Our <span className="text-blue-500">Courses</span>
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {courseList.map((course) => (
          <div
            key={course.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-blue-500 transition duration-300 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <img
              src={course.image}
              alt={course.name}
              className="w-full h-56 object-cover hover:scale-105 transition duration-500"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2">{course.name}</h2>
              <p className="text-gray-400 text-sm mb-4">{course.desc}</p>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-400">{course.price}</span>
                <button className="bg-blue-600 hover:bg-blue-700 transition duration-300 px-4 py-2 rounded-lg text-sm font-medium">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Courses;
