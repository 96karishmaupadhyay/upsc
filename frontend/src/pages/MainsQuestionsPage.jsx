import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllMainsQuestions } from "../redux/actions/mainsQuestionsActions";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../section/Footer";

const MainsQuestionsPage = () => {
  const { subject } = useParams();
  const dispatch = useDispatch();
  const mainsState = useSelector((state) => state.mains);
  const { data: mainsData = [] } = mainsState;

  const [showAnswers, setShowAnswers] = useState({});

  useEffect(() => {
    dispatch(getAllMainsQuestions());
  }, [dispatch]);

  // Filter questions by subject
  const filteredQuestions = mainsData.filter((q) => q.subject === subject);

  const toggleAnswer = (id) => {
    setShowAnswers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <Navbar />

      <div className="p-6 w-full ">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Mains Questions - {subject}
        </h1>

        <Link
          to="/mains"
          className="text-green-600 mb-6 inline-block font-medium hover:underline"
        >
          ← Back to subjects
        </Link>

        {filteredQuestions.length === 0 ? (
          <p className="text-gray-500 text-center mt-8">
            No questions available for this subject.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredQuestions.map((q) => (
              <div
                key={q._id}
                className="bg-white p-4  shadow-md border-1 border-gray-200"
              >
                <div className="flex justify-between" >

                {/* Question */}
                <h3 className="font-semibold mb-2">{q.question}</h3>

                {/* Show/Hide Button */}
                <button
                  onClick={() => toggleAnswer(q._id)}
                  className="px-4 py-2 bg-green-600 text-white  hover:bg-green-700 transition mb-2"
                >
                  {showAnswers[q._id] ? "Hide Answer" : "Show Answer"}
                </button>
                </div>
<div>      
                {/* Answer Accordion */}
                {showAnswers[q._id] && (
                  <div className="p-3 bg-green-50 border border-green-200  text-green-800 transition-all duration-300">
                    <p className="font-medium">Answer: {q.answer}</p>
                  </div>
                )}

                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default MainsQuestionsPage;
