import { FiCheck } from "react-icons/fi";

function Sidebar({ total, current, setCurrent, answers, flagged }) {
  return (
    <div className="sidebar-card">
      <h3 className="sidebar-title">Questions</h3>

      {[...Array(total)].map((_, index) => {
        const questionNumber = index + 1;

        const isActive = current === index;

        const isAnswered =
          answers &&
          answers[questionNumber] &&
          answers[questionNumber].toString().trim() !== "";

        const isFlagged =
          flagged && flagged.includes(questionNumber);

        return (
          <div
            key={index}
            className={`question-box
              ${isActive ? "active" : ""}
              ${isAnswered ? "answered" : ""}
              ${isFlagged ? "flagged" : ""}
            `}
            onClick={() => setCurrent(index)}
          >
            <span>{questionNumber}</span>

            {/* Answered Icon */}
            {isAnswered && !isActive && (
              <FiCheck className="check-icon" />
            )}

            {/* Flag Icon */}
            {isFlagged && (
              <span style={{ marginLeft: "6px" }}>🚩</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Sidebar;