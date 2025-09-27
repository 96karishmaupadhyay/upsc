import React from "react";
import QuestionTypeModuleCard from "../components/QuestionTypeModuleCard";
import { Link } from "react-router-dom"; // Import Link
import { BookOpen, FileText } from "lucide-react"; // Import icons
// Dummy Data with path 
const questionTypeModules = [ 
  { 
    examType: "Prelims", 
    questionType: "MCQ", 
    author: "Kusumakar", 
    icon: <BookOpen className="w-6 h-6" strokeWidth={1.5} />, 
    path: "/prelims", // Link path 
    bgColor: "bg-gradient-to-br from-orange-400 to-yellow-500"
  }, 
  { 
    examType: "Mains", 
    questionType: "Descriptive", 
    author: "Kusumakar", 
    icon: <FileText className="w-6 h-6" strokeWidth={1.5} />, 
    path: "/mains", // Link path 
    bgColor: "bg-gradient-to-br from-teal-400 to-green-500"
  }
]; 
const QuestionModuleSection = () => { 
  return ( 
    <section className="p-0 md:p-8 m-4 sm:m-0"> 
      {/* Title */}
      <div className="text-left mb-4 border-t-1 border-gray-600 pt-4">
        <h2 className="text-3xl sm:2xl font-bold text-gray-800 mb-4"> 
          Select Prelims or Mains 
        </h2>
        
      </div>

      {/* Cards Grid - Properly Aligned with Links */}
      <div className="flex flex-wrap justify-start gap-8 mx-auto"> 
        {questionTypeModules.map((module, index) => ( 
          <Link key={index} to={module.path} className="flex justify-center">
            <QuestionTypeModuleCard 
              {...module} 
              className={`${module.bgColor} w-[360px]`}
            />
          </Link> 
        ))} 
      </div>
    </section> 
  ); 
}; 
export default QuestionModuleSection