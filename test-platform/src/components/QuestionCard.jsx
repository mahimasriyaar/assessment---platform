import React, { useState, useEffect } from "react";
import "../index.css";

import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { dracula } from "@uiw/codemirror-theme-dracula";

const QuestionCard = ({
  questionData,
  questionNumber,
  onAnswer,
  savedAnswer
}) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [descriptiveAnswer, setDescriptiveAnswer] = useState("");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  if (!questionData) {
    return <div className="question-card">Loading question...</div>;
  }

  useEffect(() => {
    if (!savedAnswer) return;

    if (questionData.type === "MCQ") {
      setSelectedOption(savedAnswer);
    }

    if (questionData.type === "DESCRIPTIVE") {
      setDescriptiveAnswer(savedAnswer);
    }

    if (questionNumber === 2 || questionNumber === 4) {
      setCode(savedAnswer);
    }
  }, [savedAnswer, questionData.type, questionNumber]);

  useEffect(() => {
    if (!savedAnswer) {
      if (questionNumber === 2) {
        setCode(`function twoSum(nums, target) {\n\n}`);
      }

      if (questionNumber === 4) {
        setCode(`function isPalindrome(str) {\n\n}`);
      }
    }
  }, [questionNumber, savedAnswer]);

  const getPoints = () => {
    if (questionNumber === 2 || questionNumber === 4) return 20;
    if (questionData.type === "DESCRIPTIVE") return 15;
    return 10;
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    onAnswer(questionNumber, option);
  };

  const handleDescriptiveChange = (e) => {
    setDescriptiveAnswer(e.target.value);
    onAnswer(questionNumber, e.target.value);
  };

 const handleCodeChange = (value) => {
  setCode(() => value);   // Force latest state update

  onAnswer(questionNumber, value);

  // Optional: remove stale output when code changes
  setOutput("");
  setError("");
};

  const runTests = () => {
    const latestCode = code;
    try {
      setError("");
      setOutput("");

      const sandbox = new Function(`
        "use strict";
        ${latestCode}
        return {
          twoSum: typeof twoSum !== "undefined" ? twoSum : null,
          isPalindrome: typeof isPalindrome !== "undefined" ? isPalindrome : null
        }
      `);

      const functions = sandbox();

      let userFunction;
      let testCases = [];

      if (questionNumber === 2) {
        userFunction = functions.twoSum;
        if (!userFunction) throw new Error("twoSum function not found");

        testCases = [
          { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
          { input: [[3, 2, 4], 6], expected: [1, 2] },
        ];
      }

      if (questionNumber === 4) {
        userFunction = functions.isPalindrome;
        if (!userFunction) throw new Error("isPalindrome function not found");

        testCases = [
          { input: ["racecar"], expected: true },
          { input: ["hello"], expected: false },
        ];
      }

      let results = "";

      testCases.forEach((test, index) => {
        const result = userFunction(...test.input);

        if (JSON.stringify(result) === JSON.stringify(test.expected)) {
          results += `Test Case ${index + 1}: Passed\n`;
        } else {
          results += `Test Case ${index + 1}: Failed\nExpected: ${JSON.stringify(
            test.expected
          )}\nGot: ${JSON.stringify(result)}\n\n`;
        }
      });

      setOutput(results);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="question-card">

      <div className="question-header">
        <div></div>
        <span className="mcq-tag">
          {questionNumber === 2 || questionNumber === 4
            ? "CODING"
            : questionData.type}
        </span>
      </div>

      <p style={{ fontWeight: "770", fontSize: "22px", marginTop: "4px" }}>
        {questionData.question}
      </p>

      <p style={{ color: "#777", fontSize: "14px", marginTop: "1px" }}>
        {getPoints()} points
      </p>

      {questionNumber === 2 || questionNumber === 4 ? (
        <>
          <p style={{ marginTop: "8px", fontSize: "14px", color: "#555" }}>
            {questionData.description}
          </p>

          <div style={{ marginTop: "15px" }}>
            <CodeMirror
              value={code}
              height="230px"
              theme={dracula}
              extensions={[javascript()]}
              onChange={handleCodeChange}
            />
          </div>

          {questionNumber === 2 && (
            <div
              style={{
                marginTop: "18px",
                background: "#f1f1f1",
                color: "black",
                padding: "12px",
                borderRadius: "8px",
                lineHeight: "1.3"
              }}
            >
              <h4 style={{ marginBottom: "6px" }}>Test Cases</h4>

              <p style={{ margin: "2px 0" }}><strong>Input:</strong></p>
              <pre style={{ margin: "2px 0" }}>[2, 7, 11, 15], 9</pre>
              <p style={{ margin: "2px 0" }}><strong>Expected:</strong></p>
              <pre style={{ margin: "2px 0" }}>[0, 1]</pre>

              <p style={{ margin: "6px 0 2px 0" }}><strong>Input:</strong></p>
              <pre style={{ margin: "2px 0" }}>[3, 2, 4], 6</pre>
              <p style={{ margin: "2px 0" }}><strong>Expected:</strong></p>
              <pre style={{ margin: "2px 0" }}>[1, 2]</pre>
            </div>
          )}

          {questionNumber === 4 && (
            <div
              style={{
                marginTop: "18px",
                background: "#f1f1f1",
                color: "black",
                padding: "12px",
                borderRadius: "8px",
                lineHeight: "1.3"
              }}
            >
              <h4 style={{ marginBottom: "6px" }}>Test Cases</h4>

              <p style={{ margin: "2px 0" }}><strong>Input:</strong></p>
              <pre style={{ margin: "2px 0" }}>racecar</pre>
              <p style={{ margin: "2px 0" }}><strong>Expected:</strong></p>
              <pre style={{ margin: "2px 0" }}>true</pre>

              <p style={{ margin: "6px 0 2px 0" }}><strong>Input:</strong></p>
              <pre style={{ margin: "2px 0" }}>hello</pre>
              <p style={{ margin: "2px 0" }}><strong>Expected:</strong></p>
              <pre style={{ margin: "2px 0" }}>false</pre>
            </div>
          )}

          <button
            onClick={runTests}
            style={{
              marginTop: "12px",
              padding: "8px 16px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Run Tests
          </button>

          {output && <pre className="output-success">{output}</pre>}
          {error && <pre className="output-error">{error}</pre>}
        </>
      ) : questionData.type === "DESCRIPTIVE" ? (
        <>
          <p style={{ marginTop: "8px", fontSize: "14px", color: "#555" }}>
            {questionData.description}
          </p>

          <textarea
            value={descriptiveAnswer}
            onChange={handleDescriptiveChange}
            placeholder="Your Answer..."
            className="descriptive-box"
          />
        </>
      ) : (
        <>
          <p style={{ marginTop: "8px", fontSize: "14px", color: "#555" }}>
            {questionData.description}
          </p>

          <div className="options">
            {questionData.options.map((option, index) => (
              <label
                key={index}
                className={`option ${
                  selectedOption === option ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name={`question-${questionNumber}`}
                  checked={selectedOption === option}
                  onChange={() => handleOptionSelect(option)}
                />
                {option}
              </label>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default QuestionCard;