import React from "react"; 
import { Link } from "react-router-dom"; // Import Link 
import { BookOpen, FileText, ArrowRight } from "lucide-react"; 

// Question Type Module Card Component

const QuestionTypeModuleCard = ({ examType, questionType, author, icon, className = "" }) => {
  return (
    <div className={`relative overflow-hidden  p-8 h-48 w-80 text-white font-medium shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer ${className}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-4 -right-4 w-24 h-24 border-4 border-white rotate-45"></div>
        <div className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-white rotate-45"></div>
        <div className="absolute top-1/2 right-1/4 w-12 h-12 border-2 border-white rotate-45"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center mb-4">
            {icon}
            <span className="ml-2 text-sm opacity-90">{questionType}</span>
          </div>
          
          <h3 className="text-xl font-bold mb-2 leading-tight">
            {examType}
          </h3>
          
          <p className="text-sm opacity-90">
            By {author}
          </p>
        </div>
        
        <div className="flex justify-end">
          <ArrowRight className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default QuestionTypeModuleCard