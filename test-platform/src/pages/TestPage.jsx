import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import QuestionCard from "../components/QuestionCard";
import ProctoringPanel from "../components/ProctoringPanel";
import SubmitModal from "../components/SubmitModal";
import questions from "../data/questions";

const TestPage = () => {
  const navigate = useNavigate();
  const testRef = useRef(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600);
  const [alerts, setAlerts] = useState([]);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
 const [flagged, setFlagged] = useState([]);

  // Store answers globally here
  const [answers, setAnswers] = useState({});

  /*TIMER  */
/*TIMER + AUTO SUBMIT  */

useEffect(() => {
  const timer = setInterval(() => {

    setTimeLeft(prev => {

      if (prev <= 1) {

        // Stop timer
        clearInterval(timer);

        // Auto submit test
        setShowSubmitModal(false);
        navigate("/completed");

        return 0;
      }

      return prev - 1;
    });

  }, 1000);

  return () => clearInterval(timer);

}, []);
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `⏳ ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };




useEffect(() => {

  const handleVisibilityChange = () => {
    if (document.visibilityState === "hidden") {
      setAlerts(prev => ["Tab switch detected", ...prev]);
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };

}, []);

  /*  SUBMIT  */
  const handleConfirmSubmit = () => {
    setShowSubmitModal(false);
    navigate("/completed");
  };

  /*  CORRECT ANSWER HANDLER  */
  const handleAnswer = (questionNumber, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionNumber]: value, // store using questionNumber
    }));
  };

  /*  ANSWER COUNT  */
  const answeredCount = Object.values(answers).filter(
    (ans) => ans && ans.toString().trim() !== ""
  ).length;

  return (
    <div className="test-container" ref={testRef}>
      <div className="container">
        <Header
  time={formatTime()}
  onSubmit={() => setShowSubmitModal(true)}
  onAlert={(msg) => {
    setAlerts(prev => {
      const updated = [msg, ...prev];

      if (updated.length >= 5) {
        alert("You have reached the alert limit. The test will be auto submitted.");

        navigate("/completed");
      }

      return updated.slice(0, 5);
    });
  }}
/>

        <div className="main-layout">
          <Sidebar
  total={questions.length}
  current={currentQuestion}
  setCurrent={setCurrentQuestion}
  answers={answers}
  flagged={flagged}
/>

          <div>
            <QuestionCard
              questionData={questions[currentQuestion]}
              questionNumber={currentQuestion + 1}
              onAnswer={handleAnswer}
              savedAnswer={answers[currentQuestion + 1]}
            />

            <div className="bottom-nav">
              <button
                className="prev-btn"
                disabled={currentQuestion === 0}
                onClick={() =>
                  setCurrentQuestion((prev) => prev - 1)
                }
              >
                Previous
              </button>

              {/*  DYNAMIC COUNTER */}
              <div
                style={{
                  fontWeight: "600",
                  color: "#2563eb",
                  alignSelf: "center",
                }}
              >
                Answered: {answeredCount} / {questions.length}
              </div>

              <button
                className="next-btn"
                disabled={
                  currentQuestion === questions.length - 1
                }
                onClick={() =>
                  setCurrentQuestion((prev) => prev + 1)
                }
              >
                Next
              </button>
            </div>
          </div>

          <ProctoringPanel alerts={alerts} />
        </div>
      </div>

      <SubmitModal
        show={showSubmitModal}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowSubmitModal(false)}
      />
    </div>
  );
};

const toggleFlag = () => {
  const questionNumber = currentQuestion + 1;

  setFlagged(prev =>
    prev.includes(questionNumber)
      ? prev.filter(q => q !== questionNumber)
      : [...prev, questionNumber]
  );
};


export default TestPage;