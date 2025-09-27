import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllMainsQuestions } from "../redux/actions/mainsQuestionsActions";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../section/Footer";
import { FileText, ArrowRight } from "lucide-react";

// Gradient colors for cards
const gradientColors = [
  "from-teal-400 to-green-500",
  "from-orange-400 to-yellow-500",
  "from-purple-400 to-pink-500",
  "from-blue-400 to-indigo-500",
  "from-red-400 to-pink-500",
];

// Subject Card (Module Card Styling)
const SubjectCard = ({ subject, onClick, bgColor, paidType }) => {
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden p-8 h-48 w-80 text-white font-medium shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer  flex flex-col justify-between`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-4 -right-4 w-24 h-24 border-4 border-white rotate-45"></div>
        <div className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-white rotate-45"></div>
        <div className="absolute top-1/2 right-1/4 w-12 h-12 border-2 border-white rotate-45"></div>
      </div>

      {/* Paid/Free Badge */}
      <div
        className={`absolute top-4 right-4 px-3 py-1  text-xs font-bold uppercase border border-white bg-opacity-30 ${
          paidType ? "bg-red-300" : "bg-green-300"
        }`}
      >
        {paidType ? "Paid" : "Free"}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5" />
            <span className="ml-2 text-sm opacity-90">Subject</span>
          </div>
          <h3 className="text-xl font-bold mb-2 leading-tight">{subject}</h3>
        </div>
        <div className="flex justify-end">
          <ArrowRight className="w-6 h-6" />
        </div>
      </div>

      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bgColor} -z-10`}></div>
    </div>
  );
};

// Main Page
const MainsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const mainsState = useSelector((state) => state.mains);
  const { data: mainsData = [] } = mainsState;

  const [subjects, setSubjects] = useState([]);

  // Fetch mains questions on mount
  useEffect(() => {
    dispatch(getAllMainsQuestions());
  }, [dispatch]);

  // Extract unique subjects with boolean paidType
  useEffect(() => {
    const subjectMap = {};
    mainsData.forEach((q) => {
      if (q.subject && subjectMap[q.subject] === undefined) {
        subjectMap[q.subject] = q.paidType || false;
      }
    });
    const subjectsArray = Object.entries(subjectMap).map(([subject, paidType]) => ({
      subject,
      paidType,
    }));
    setSubjects(subjectsArray);
  }, [mainsData]);

  const handleClickSubject = (subject) => {
    navigate(`/mains/${subject}`);
  };

  return (
    <>
      <Navbar />
      <div className="p-4 md:p-8">
        <h1 className="text-3xl font-bold mb-6 mt-10"> Mains subjects </h1>
        {subjects.length === 0 ? (
          <p className="text-gray-500 text-center">No subjects available.</p>
        ) : (
          <div className="flex  justify-start flex-wrap gap-4 " >
            {subjects.map((item, index) => (
              <SubjectCard
                key={item.subject}
                subject={item.subject}
                paidType={item.paidType}
                onClick={() => handleClickSubject(item.subject)}
                bgColor={gradientColors[index % gradientColors.length]}
              />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default MainsPage;
