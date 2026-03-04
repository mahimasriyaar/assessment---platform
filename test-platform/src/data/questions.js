const questions = [
  {
    id: 1,
    type: "MCQ",
    points: 10,
    question: "What is React?",
    description: "Select the most accurate description of React.",
    options: [
      "A JavaScript library for building user interfaces",
      "A CSS framework",
      "A database management system",
      "A backend framework"
    ],
    correctAnswer: "A JavaScript library for building user interfaces"
  },

  {
    id: 2,
    type: "CODING",
    points: 20,
    question: "Two Sum Problem",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    language: "javascript",
    defaultCode: `function twoSum(nums, target) {\n\n}`,
    testCases: [
      {
        input: [[2, 7, 11, 15], 9],
        expected: [0, 1]
      },
      {
        input: [[3, 2, 4], 6],
        expected: [1, 2]
      }
    ]
  },

  {
    id: 3,
    type: "DESCRIPTIVE",
    points: 15,
    question: "Explain Virtual DOM",
    description:
      "In your own words, explain what the Virtual DOM is and why it is important in React applications."
  },

  {
    id: 4,
    type: "CODING",
    points: 10,
    question: "Palindrome Checker",
    description:
      "Write a function that checks whether a given string is a palindrome. A palindrome is a word, phrase, number, or other sequence of characters that reads the same forward and backward.",
    language: "javascript",
    defaultCode: `function isPalindrome(str) {\n\n}`,
    testCases: [
      {
        input: ["racecar"],
        expected: true
      },
      {
        input: ["hello"],
        expected: false
      }
    ]
  },

  {
    id: 5,
    type: "MCQ",
    points: 10,
    question: "Select the React hook primarily used for handling side effects.",
    description: "Select the React hook used for side effects.",
    options: [
      "useState",
      "useEffect",
      "useContext",
      "useReducer"
    ],
    correctAnswer: "useEffect"
  }
];

export default questions;