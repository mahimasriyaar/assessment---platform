import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

const TestCompleted = () => {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();   //  added

  const handleRating = (value) => {
    if (!submitted) {
      setRating(value);
      setSubmitted(true);
    }
  };

  const handleLeave = () => {
    navigate("/");   //  change this route if needed
  };

  return (
    <div className="completed-container">
      <div className="completed-card">
        <h1>Test Successfully Completed 🎉 </h1>
        <p>Thank you for attending the assessment!</p>

        <div className="feedback-section">
          <h3>Rate our Web Application</h3>

          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= rating ? "star active" : "star"}
                onClick={() => handleRating(star)}
              >
                ★
              </span>
            ))}
          </div>

          {submitted && (
            <p className="thank-you-msg">
              Thank you for rating us {rating} ⭐
            </p>
          )}
        </div>

        {/*  NEW LEAVE BUTTON */}
        <button className="leave-btn" onClick={handleLeave}>
          Leave
        </button>

      </div>
    </div>
  );
};

export default TestCompleted;