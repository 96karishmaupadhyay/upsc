import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Edit, Trash2, Plus, List, BookOpen, FileText } from "lucide-react";
import {
  createMainsQuestion,
  getAllMainsQuestions,
  updateMainsQuestion,
  deleteMainsQuestion,
} from "../redux/actions/mainsQuestionsActions";

// Initial Form Data
const initialPrelimsFormData = {
  question: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctAnswer: "",
  explanation: "",
  createdAt: "",
};

const initialMainsFormData = {
  question: "",
  answer: "",
  subject: "",
  year: "",
  paidType: true,
};

export default function AdminPage() {
  const dispatch = useDispatch();

  // Redux state for Mains
  const mainsState = useSelector((state) => state.mains);
  const { loading, success, error, data } = mainsState; // data can be array

  // Local state
  const [activeView, setActiveView] = useState("dashboard");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(""); // "prelims" or "mains"
  const [prelimsQuestions, setPrelimsQuestions] = useState([]);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteQuestion, setDeleteQuestion] = useState(null);
  const [prelimsFormData, setPrelimsFormData] = useState(initialPrelimsFormData);
  const [mainsFormData, setMainsFormData] = useState(initialMainsFormData);

  const adminInfo = {
    name: "Admin Name",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  };

  // Fetch mains questions on mount
  useEffect(() => {
    dispatch(getAllMainsQuestions());
  }, [dispatch]);

  // Show alerts on success or error
  useEffect(() => {
    if (success) alert("Mains Question added/updated successfully ✅");
    if (error) alert("Error: " + error);
  }, [success, error]);

  const resetForm = () => {
    setPrelimsFormData(initialPrelimsFormData);
    setMainsFormData(initialMainsFormData);
    setEditingQuestion(null);
  };

  const openModal = (type, question = null) => {
    setModalType(type);
    setShowModal(true);
    if (question) {
      setEditingQuestion(question);
      if (type === "prelims") setPrelimsFormData(question);
      else setMainsFormData(question);
    } else resetForm();
  };

  const handleAddOrUpdate = () => {
    if (modalType === "prelims") {
      if (!prelimsFormData.question.trim()) return;
      const newQuestion = {
        id: editingQuestion ? editingQuestion.id : Date.now(),
        ...prelimsFormData,
        createdAt: new Date().toLocaleDateString(),
      };
      setPrelimsQuestions((prev) =>
        editingQuestion ? prev.map((q) => (q.id === editingQuestion.id ? newQuestion : q)) : [...prev, newQuestion]
      );
    } else {
      if (!mainsFormData.question.trim() || !mainsFormData.answer.trim() || !mainsFormData.subject || !mainsFormData.year) return;
      const payload = {
        ...mainsFormData,
        year: Number(mainsFormData.year),
      };
      if (editingQuestion) dispatch(updateMainsQuestion(editingQuestion._id, payload));
      else dispatch(createMainsQuestion(payload));
    }
    setShowModal(false);
    resetForm();
  };

  const handleEdit = (question, type) => openModal(type, question);

  const handleDelete = (question, type) => {
    setDeleteQuestion({ ...question, type });
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (deleteQuestion.type === "prelims") {
      setPrelimsQuestions((prev) => prev.filter((q) => q.id !== deleteQuestion.id));
    } else {
      dispatch(deleteMainsQuestion(deleteQuestion._id));
    }
    setShowDeleteModal(false);
    setDeleteQuestion(null);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteQuestion(null);
  };

  const menuItems = [
    { id: "add-prelims", label: "Add Prelims Question", icon: Plus, action: () => openModal("prelims") },
    { id: "add-mains", label: "Add Mains Question", icon: Plus, action: () => openModal("mains") },
    { id: "prelims-list", label: "Prelims List", icon: List, action: () => setActiveView("prelims-list") },
    { id: "mains-list", label: "Mains List", icon: List, action: () => setActiveView("mains-list") },
  ];

  const renderQuestionList = (questions, type) => (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 capitalize">{type} Questions ({questions.length})</h2>
      {questions.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <p className="text-gray-500 text-lg">No questions found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((question, index) => (
            <div key={question.id || question._id} className="bg-white p-6 rounded-lg border shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-gray-800">Question {index + 1}</h3>
                <div className="flex space-x-2">
                  <button onClick={() => handleEdit(question, type)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-md">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(question, type)} className="p-2 text-red-600 hover:bg-red-50 rounded-md">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="text-gray-700 mb-3">{question.question}</p>
              {type === "prelims" && ["A", "B", "C", "D"].map((option) => (
                <div
                  key={option}
                  className={`p-2 rounded border text-sm mb-1 ${
                    question.correctAnswer === option ? "bg-green-50 border-green-200 text-green-800" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <span className="font-semibold">{option}:</span> {question[`option${option}`]}
                </div>
              ))}
              {type === "prelims" && question.explanation && (
                <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
                  <span className="font-semibold">Explanation:</span> {question.explanation}
                </div>
              )}
              {type === "prelims" && question.createdAt && <div className="text-xs text-gray-500 mt-2">Added on: {question.createdAt}</div>}
              {type === "mains" && question.answer && (
                <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-800">
                  <span className="font-semibold">Answer:</span> {question.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white shadow-lg border-r border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center space-x-4">
          <img src={adminInfo.image} alt="Admin" className="w-16 h-16 rounded-full border-2 border-gray-200" />
          <div>
            <h2 className="text-xl font-bold">{adminInfo.name}</h2>
            <p className="text-gray-600 text-sm">Administrator</p>
          </div>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button onClick={item.action} className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-100 rounded-lg">
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {activeView === "dashboard" && (
          <div className="text-center py-20">
            <BookOpen className="mx-auto h-24 w-24 text-gray-400 mb-6" />
            <h1 className="text-3xl font-bold mb-4">Question Management</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h3 className="font-semibold mb-2">Prelims Questions</h3>
                <p className="text-3xl font-bold text-blue-600">{prelimsQuestions.length}</p>
              </div>
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h3 className="font-semibold mb-2">Mains Questions</h3>
                <p className="text-3xl font-bold text-green-600">{data?.length || 0}</p>
              </div>
            </div>
          </div>
        )}

        {activeView === "prelims-list" && renderQuestionList(prelimsQuestions, "prelims")}
        {activeView === "mains-list" && renderQuestionList(data || [], "mains")}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">
                {editingQuestion ? "Edit" : "Add"} {modalType === "prelims" ? "Prelims" : "Mains"} Question
              </h3>
              <button onClick={() => { setShowModal(false); resetForm(); }}><X size={24} /></button>
            </div>
            <div className="p-6 space-y-4">
              {modalType === "prelims" ? (
                <>
                  <textarea
                    value={prelimsFormData.question}
                    onChange={(e) => setPrelimsFormData({ ...prelimsFormData, question: e.target.value })}
                    placeholder="Enter question"
                    rows={3}
                    className="w-full border p-3 rounded"
                  />
                  {["A", "B", "C", "D"].map((opt) => (
                    <input
                      key={opt}
                      value={prelimsFormData[`option${opt}`]}
                      onChange={(e) => setPrelimsFormData({ ...prelimsFormData, [`option${opt}`]: e.target.value })}
                      placeholder={`Option ${opt}`}
                      className="w-full border p-3 rounded mb-2"
                    />
                  ))}
                  <select
                    value={prelimsFormData.correctAnswer}
                    onChange={(e) => setPrelimsFormData({ ...prelimsFormData, correctAnswer: e.target.value })}
                    className="w-full border p-3 rounded"
                  >
                    <option value="">Select correct answer</option>
                    {["A", "B", "C", "D"].map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  <textarea
                    value={prelimsFormData.explanation}
                    onChange={(e) => setPrelimsFormData({ ...prelimsFormData, explanation: e.target.value })}
                    placeholder="Explanation (optional)"
                    rows={3}
                    className="w-full border p-3 rounded"
                  />
                </>
              ) : (
                <>
                  <textarea
                    value={mainsFormData.question}
                    onChange={(e) => setMainsFormData({ ...mainsFormData, question: e.target.value })}
                    placeholder="Enter question"
                    rows={3}
                    className="w-full border p-3 rounded"
                  />
                  <textarea
                    value={mainsFormData.answer}
                    onChange={(e) => setMainsFormData({ ...mainsFormData, answer: e.target.value })}
                    placeholder="Enter answer"
                    rows={5}
                    className="w-full border p-3 rounded"
                  />
                  <input
                    type="text"
                    value={mainsFormData.subject}
                    onChange={(e) => setMainsFormData({ ...mainsFormData, subject: e.target.value })}
                    placeholder="Subject"
                    className="w-full border p-3 rounded"
                  />
                  <input
                    type="number"
                    value={mainsFormData.year}
                    onChange={(e) => setMainsFormData({ ...mainsFormData, year: e.target.value })}
                    placeholder="Year"
                    className="w-full border p-3 rounded"
                  />
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={!!mainsFormData.paidType}
                      onChange={(e) => setMainsFormData({ ...mainsFormData, paidType: e.target.checked })}
                    />
                    <span>Paid Content</span>
                  </div>
                </>
              )}

              <div className="flex justify-end space-x-3 mt-4">
                <button onClick={() => { setShowModal(false); resetForm(); }} className="px-4 py-2 bg-gray-100 rounded">Cancel</button>
                <button onClick={handleAddOrUpdate} className="px-6 py-2 bg-blue-600 text-white rounded">
                  {editingQuestion ? "Update" : "Add"} Question
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold mb-2">Delete Question</h3>
            <p className="text-gray-500 mb-4">Are you sure? This action cannot be undone.</p>
            <div className="flex justify-end space-x-3">
              <button onClick={cancelDelete} className="px-4 py-2 bg-gray-100 rounded">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
