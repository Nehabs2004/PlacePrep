import React, { useState, useEffect, useContext } from 'react';
import { X, Timer, Award, CheckCircle2, AlertCircle, RefreshCw, Sparkles, BookOpen } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { callClaude } from '../services/aiService';

const APTITUDE_QUESTIONS = [
  {
    id: 1,
    category: "Quantitative",
    question: "A train travels 360 km in 4 hours. What is its speed?",
    options: ["80 km/h", "85 km/h", "90 km/h", "95 km/h"],
    correctAnswer: 2 // Index 2: 90 km/h
  },
  {
    id: 2,
    category: "Quantitative",
    question: "A can complete a work in 10 days, and B can do the same work in 15 days. Working together, in how many days will they complete the work?",
    options: ["5 days", "6 days", "7 days", "8 days"],
    correctAnswer: 1 // Index 1: 6 days
  },
  {
    id: 3,
    category: "Quantitative",
    question: "The average of 5 consecutive numbers is 20. What is the largest of these numbers?",
    options: ["21", "22", "23", "24"],
    correctAnswer: 1 // Index 1: 22
  },
  {
    id: 4,
    category: "Quantitative",
    question: "In a mixture of 60 liters, the ratio of milk to water is 2:1. If the ratio is to be 1:2, how much water must be added to the mixture?",
    options: ["40 liters", "50 liters", "60 liters", "80 liters"],
    correctAnswer: 2 // Index 2: 60 liters
  },
  {
    id: 5,
    category: "Logical",
    question: "Find the next number in the series: 2, 6, 12, 20, ___",
    options: ["26", "28", "30", "32"],
    correctAnswer: 2 // Index 2: 30
  },
  {
    id: 6,
    category: "Logical",
    question: "If COLD is coded as DPME, how is HOT coded in that system?",
    options: ["IPU", "IPO", "INS", "HOU"],
    correctAnswer: 0 // Index 0: IPU
  },
  {
    id: 7,
    category: "Logical",
    question: "Pointing to a man, a woman says: 'His mother is the only daughter of my mother.' How is the woman related to the man?",
    options: ["Sister", "Mother", "Grandmother", "Aunt"],
    correctAnswer: 1 // Index 1: Mother
  },
  {
    id: 8,
    category: "Verbal",
    question: "Choose the synonym of the word 'ARTICULATE'.",
    options: ["Hesitant", "Fluent", "Secretive", "Rough"],
    correctAnswer: 1 // Index 1: Fluent
  },
  {
    id: 9,
    category: "Verbal",
    question: "Find the correctly spelled word from the options:",
    options: ["Accomodate", "Accommoadate", "Accommodate", "Acomodate"],
    correctAnswer: 2 // Index 2: Accommodate
  },
  {
    id: 10,
    category: "Verbal",
    question: "Complete the sentence: 'He was too proud to acknowledge his mistakes, so he instead ___ all feedback.'",
    options: ["Dismissed", "Respected", "Patronized", "Adopted"],
    correctAnswer: 0 // Index 0: Dismissed
  }
];

const TECHNICAL_QUESTIONS = [
  {
    id: 1,
    category: "Data Structures",
    question: "Which of the following data structures operates on a FIFO (First In, First Out) basis?",
    options: ["Stack", "Queue", "Binary Tree", "Heap"],
    correctAnswer: 1 // Queue
  },
  {
    id: 2,
    category: "Algorithms",
    question: "What is the worst-case time complexity of the Quick Sort algorithm?",
    options: ["O(n log n)", "O(n)", "O(n^2)", "O(2^n)"],
    correctAnswer: 2 // O(n^2)
  },
  {
    id: 3,
    category: "Databases",
    question: "Which SQL keyword is used to sort the result-set in SQL queries?",
    options: ["SORT BY", "ORDER BY", "GROUP BY", "ALIGN BY"],
    correctAnswer: 1 // ORDER BY
  },
  {
    id: 4,
    category: "DevOps",
    question: "What is the primary purpose of Docker containerization?",
    options: ["To host websites statically", "To package applications and dependencies into isolated environments", "To store big data files", "To compile high level code"],
    correctAnswer: 1
  },
  {
    id: 5,
    category: "OOPs",
    question: "Which of the following is NOT a core OOP (Object-Oriented Programming) concept?",
    options: ["Encapsulation", "Compilation", "Polymorphism", "Inheritance"],
    correctAnswer: 1 // Compilation
  },
  {
    id: 6,
    category: "Programming",
    question: "In Java, what is the default value of a boolean instance variable?",
    options: ["true", "false", "null", "0"],
    correctAnswer: 1 // false
  },
  {
    id: 7,
    category: "Networking",
    question: "What is the size of an IPv4 address?",
    options: ["8 bits", "16 bits", "32 bits", "64 bits"],
    correctAnswer: 2 // 32 bits
  },
  {
    id: 8,
    category: "Web Tech",
    question: "Which HTTP status code represents the resource 'Not Found' error?",
    options: ["200", "301", "403", "404"],
    correctAnswer: 3 // 404
  },
  {
    id: 9,
    category: "Data Structures",
    question: "Which of the following represents a non-linear data structure?",
    options: ["Array", "Linked List", "Stack", "Graph"],
    correctAnswer: 3 // Graph
  },
  {
    id: 10,
    category: "APIs",
    question: "What does the 'R' in REST architecture stand for?",
    options: ["Representation", "Representational", "Real", "Resilient"],
    correctAnswer: 1 // Representational
  }
];

export default function AptitudeTestModal({ testType, onClose }) {
  const { apiKey } = useContext(AppContext);
  const questions = testType === 'technical' ? TECHNICAL_QUESTIONS : APTITUDE_QUESTIONS;
  const initialTime = testType === 'technical' ? 20 * 60 : 15 * 60; // 20 or 15 mins

  const [testState, setTestState] = useState('intro'); // 'intro' | 'active' | 'completed'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [score, setScore] = useState(null);
  const [aiReport, setAiReport] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Timer Hook
  useEffect(() => {
    if (testState !== 'active') return;

    if (timeLeft <= 0) {
      submitTest();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, testState]);

  const startTest = () => {
    setAnswers(Array(questions.length).fill(null));
    setCurrentIdx(0);
    setTimeLeft(initialTime);
    setTestState('active');
    setAiReport('');
  };

  const handleSelectAnswer = (optIndex) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentIdx] = optIndex;
    setAnswers(updatedAnswers);
  };

  const submitTest = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setTestState('completed');
  };

  const getAiExplanation = async () => {
    setAiLoading(true);
    try {
      const wrongAnswersList = [];
      questions.forEach((q, idx) => {
        if (answers[idx] !== q.correctAnswer) {
          wrongAnswersList.push({
            question: q.question,
            correctAnswer: q.options[q.correctAnswer],
            yourAnswer: answers[idx] !== null ? q.options[answers[idx]] : "Not Answered",
            category: q.category
          });
        }
      });

      const messageBody = `Student scored ${score}/${questions.length} on the ${testType} test.
Here is the detailed list of questions they got WRONG:
${JSON.stringify(wrongAnswersList)}

Provide a step-by-step mathematical, logical, or technical explanation for each wrong answer. Keep the tone motivational and suggest specific practice topics.`;

      const response = await callClaude(
        [{ role: 'user', content: messageBody }],
        "You are an expert placement trainer. Provide detailed math and CS solutions to students who made mistakes in mock tests. Highlight correct formulas and coding concepts.",
        apiKey
      );
      setAiReport(response);
    } catch (err) {
      setAiReport("AI temporarily unavailable. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto">
      <div className="w-full max-w-4xl bg-darkSurface border border-darkBorder rounded-2xl flex flex-col max-h-[90vh] shadow-2xl relative">
        {/* Header */}
        <div className="p-4 border-b border-darkBorder flex items-center justify-between bg-darkBg/50">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-secondaryAccent animate-bounce" />
            <h3 className="text-lg font-bold text-textPrimary capitalize">
              {testType === 'technical' ? 'Technical CS Quiz' : 'General Aptitude Practice'}
            </h3>
          </div>
          {testState !== 'active' && (
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-darkBg text-textMuted hover:text-textPrimary"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {testState === 'intro' && (
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 rounded-full bg-primaryAccent/10 text-primaryAccent flex items-center justify-center mx-auto text-4xl">
                📝
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h4 className="text-xl font-bold text-textPrimary">Read Instructions Carefully</h4>
                <p className="text-sm text-textMuted leading-relaxed">
                  This test consists of <strong>{questions.length} questions</strong>. You have <strong>{initialTime / 60} minutes</strong> to complete it. Once started, the timer cannot be paused.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6 text-left">
                  <div className="bg-darkBg p-3 rounded-xl border border-darkBorder">
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Format</span>
                    <p className="text-sm font-semibold text-textPrimary mt-0.5">Multiple Choice</p>
                  </div>
                  <div className="bg-darkBg p-3 rounded-xl border border-darkBorder">
                    <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">Auto Grader</span>
                    <p className="text-sm font-semibold text-textPrimary mt-0.5">Instant Score + AI Review</p>
                  </div>
                </div>
              </div>
              <div className="pt-4 flex justify-center gap-3">
                <button onClick={onClose} className="btn-secondary px-6 py-3">
                  Go Back
                </button>
                <button onClick={startTest} className="btn-primary px-8 py-3">
                  Start Test Now
                </button>
              </div>
            </div>
          )}

          {testState === 'active' && (
            <div className="space-y-6">
              {/* Progress & Timer */}
              <div className="flex items-center justify-between bg-darkBg/60 p-4 rounded-xl border border-darkBorder">
                <span className="text-sm font-semibold text-textMuted">
                  Question <strong className="text-textPrimary">{currentIdx + 1}</strong> of {questions.length}
                </span>
                <div className="flex items-center gap-2 text-customWarning bg-customWarning/10 px-3 py-1.5 rounded-lg font-mono font-bold text-sm">
                  <Timer className="w-4 h-4 animate-spin" />
                  {formatTime(timeLeft)}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-darkBg h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-primaryAccent to-secondaryAccent h-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>

              {/* Question Box */}
              <div className="space-y-4">
                <span className="inline-block bg-primaryAccent/10 text-primaryAccent text-xs font-bold px-2.5 py-1 rounded">
                  {questions[currentIdx].category}
                </span>
                <h4 className="text-lg font-medium text-textPrimary leading-relaxed">
                  {questions[currentIdx].question}
                </h4>

                {/* Options */}
                <div className="grid md:grid-cols-2 gap-4 pt-2">
                  {questions[currentIdx].options.map((option, optIdx) => {
                    const isSelected = answers[currentIdx] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectAnswer(optIdx)}
                        className={`text-left px-5 py-4 rounded-xl text-sm border font-medium transition-all ${
                          isSelected
                            ? 'bg-primaryAccent/20 border-primaryAccent text-textPrimary shadow-lg shadow-primaryAccent/5'
                            : 'bg-darkBg border-darkBorder hover:border-darkBorder/80 text-textMuted hover:text-textPrimary'
                        }`}
                      >
                        <span className="inline-block w-6 h-6 rounded-lg bg-darkSurface border border-darkBorder mr-3 text-center leading-5 text-xs text-textPrimary">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation controls */}
              <div className="flex justify-between items-center pt-6 border-t border-darkBorder">
                <button
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx(prev => prev - 1)}
                  className="btn-secondary px-5 py-2.5 disabled:opacity-50"
                >
                  Previous
                </button>
                {currentIdx < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIdx(prev => prev + 1)}
                    className="btn-secondary px-5 py-2.5"
                  >
                    Next Question
                  </button>
                ) : (
                  <button
                    onClick={submitTest}
                    className="btn-primary px-8 py-2.5"
                  >
                    Submit Test
                  </button>
                )}
              </div>
            </div>
          )}

          {testState === 'completed' && (
            <div className="space-y-6">
              {/* Score Display Card */}
              <div className="card-gradient rounded-2xl p-6 text-center border border-darkBorder glow-secondary max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 rounded-full bg-secondaryAccent/10 text-secondaryAccent flex items-center justify-center mx-auto text-3xl font-extrabold">
                  🎉
                </div>
                <div>
                  <h4 className="text-xl font-bold text-textPrimary">Test Finished!</h4>
                  <p className="text-sm text-textMuted mt-1">Practice makes perfect.</p>
                </div>
                <div className="text-4xl font-extrabold text-secondaryAccent">
                  {score} <span className="text-textMuted text-lg">/ {questions.length}</span>
                </div>
                <div className="text-xs font-bold py-1 px-3 bg-secondaryAccent/10 text-secondaryAccent rounded-full inline-block">
                  Score: {Math.round((score / questions.length) * 100)}%
                </div>
              </div>

              {/* Review Section */}
              <div className="space-y-4 pt-4 text-left">
                <div className="flex items-center justify-between">
                  <h4 className="text-md font-bold text-textPrimary flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primaryAccent" />
                    Question-by-Question Review
                  </h4>
                  {score < questions.length && (
                    <button
                      onClick={getAiExplanation}
                      disabled={aiLoading}
                      className="btn-primary flex items-center gap-1.5 text-xs py-1.5 px-3"
                    >
                      {aiLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                      Explain Wrong with Claude
                    </button>
                  )}
                </div>

                {/* AI Explanation Result */}
                {aiReport && (
                  <div className="bg-darkBg border border-primaryAccent/20 rounded-xl p-5 text-sm leading-relaxed text-textPrimary whitespace-pre-line text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primaryAccent/5 rounded-full blur-xl pointer-events-none" />
                    <span className="text-xs font-bold text-primaryAccent uppercase tracking-widest block mb-3 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Claude Detailed Explanation Report
                    </span>
                    {aiReport}
                  </div>
                )}

                {/* Questions Review List */}
                <div className="space-y-4">
                  {questions.map((q, idx) => {
                    const yourAns = answers[idx];
                    const isCorrect = yourAns === q.correctAnswer;
                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border transition-colors ${
                          isCorrect ? 'bg-secondaryAccent/5 border-secondaryAccent/30' : 'bg-customDanger/5 border-customDanger/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-textMuted tracking-wider block mb-1">
                              Question {q.id} • {q.category}
                            </span>
                            <h5 className="text-sm font-medium text-textPrimary leading-relaxed">
                              {q.question}
                            </h5>
                          </div>
                          {isCorrect ? (
                            <span className="text-xs font-bold text-secondaryAccent flex items-center gap-1 bg-secondaryAccent/15 px-2 py-0.5 rounded">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-customDanger flex items-center gap-1 bg-customDanger/15 px-2 py-0.5 rounded">
                              <AlertCircle className="w-3.5 h-3.5" /> Incorrect
                            </span>
                          )}
                        </div>

                        {/* Options layout */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3.5">
                          {q.options.map((opt, optIdx) => {
                            let borderClass = 'border-darkBorder';
                            let textClass = 'text-textMuted';
                            let bgClass = 'bg-darkBg';

                            if (optIdx === q.correctAnswer) {
                              borderClass = 'border-secondaryAccent';
                              textClass = 'text-secondaryAccent font-bold';
                              bgClass = 'bg-secondaryAccent/10';
                            } else if (optIdx === yourAns && !isCorrect) {
                              borderClass = 'border-customDanger';
                              textClass = 'text-customDanger font-bold';
                              bgClass = 'bg-customDanger/10';
                            }

                            return (
                              <div
                                key={optIdx}
                                className={`text-xs p-2.5 rounded-lg border text-left leading-normal ${bgClass} ${borderClass} ${textClass}`}
                              >
                                <span className="font-bold mr-1.5">{String.fromCharCode(65 + optIdx)}.</span>
                                {opt}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 flex justify-center gap-3 border-t border-darkBorder">
                <button onClick={startTest} className="btn-secondary px-6 py-2.5 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" /> Try Again
                </button>
                <button onClick={onClose} className="btn-primary px-8 py-2.5">
                  Finish & Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
