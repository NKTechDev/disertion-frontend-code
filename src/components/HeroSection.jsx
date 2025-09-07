import {
    PencilLine,
    BookOpen,
    GraduationCap,
    FileText,
  } from "lucide-react";
  
  export default function HeroSection() {
    return (
      <section id="home" className="relative bg-white pt-[100px] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          {/* Left Content */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
              Academic help from proficient experts
            </h1>
            <p className="text-gray-600 mt-4 text-base md:text-lg">
              High-quality academic assistance with any project in the shortest time frame.
            </p>
            <button className="mt-6 bg-yellow-400 text-white font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition">
              ORDER NOW
            </button>
          </div>
  
          {/* Right Image Placeholder */}
          <div className="flex-1 relative">
            <div className="w-full h-[250px] md:h-[350px] bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm border border-gray-200">
              Image Goes Here
            </div>
          </div>
        </div>
  
        {/* Features Section */}
        <div className="bg-[#f5fbfe] mt-16 py-10">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              {
                icon: <PencilLine className="w-10 h-10 text-sky-500" />,
                title: "Free revisions according to our revision policy",
              },
              {
                icon: <BookOpen className="w-10 h-10 text-sky-500" />,
                title: "Wide variety of disciplines",
              },
              {
                icon: <GraduationCap className="w-10 h-10 text-sky-500" />,
                title: "Degree holding experts",
              },
              {
                icon: <FileText className="w-10 h-10 text-sky-500" />,
                title: "Help tailored to your needs",
              },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center space-y-3">
                {item.icon}
                <p className="text-sm font-medium text-gray-700">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  