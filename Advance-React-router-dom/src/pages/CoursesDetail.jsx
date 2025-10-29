
import {useParams } from "react-router-dom";

const CoursesDetail = () => {

 

const params = useParams();
console.log(params.id)



  return (
    <>
    
    <section className="min-h-screen bg-gray-950 text-white px-6 py-6 flex flex-col items-center">
       
      <h1 className="text-5xl font-bold mb-8 text-center">
        {params.id}  <span className="text-blue-500">Course Details</span>
      </h1>

      <div className="max-w-4xl bg-gray-900 border border-gray-800 rounded-2xl shadow-lg hover:shadow-blue-500/20 transition duration-300 p-8">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000"
          alt="Course Thumbnail"
          className="w-full h-72 object-cover rounded-xl mb-6"
        />

        <h2 className="text-3xl font-semibold mb-3">
          Full Stack Web Development
        </h2>
        <p className="text-gray-400 mb-6 leading-relaxed">
          This course will take you from zero to hero in web development.
          You’ll learn HTML, CSS, JavaScript, React for frontend and Node.js,
          Express, and MongoDB for backend. Build real-world projects and deploy them online!
        </p>

        <ul className="text-gray-300 list-disc list-inside space-y-2 mb-6">
          <li>Duration: 6 Months</li>
          <li>Level: Beginner to Advanced</li>
          <li>Certificate on Completion</li>
          <li>Real Industry Projects Included</li>
        </ul>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-semibold text-blue-400">₹4,999</span>
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition duration-300">
            Enroll Now
          </button>
        </div>
      </div>
    </section>
    </>
  );
};

export default CoursesDetail;
