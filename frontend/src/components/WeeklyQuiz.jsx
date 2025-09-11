import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import Navbar from "./Navbar";
import EndPageModal from "./EndPageModal";
import "./WeeklyQuiz.css";

const WeeklyQuiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [progress, setProgress] = useState([]);
  const [showEndPage, setShowEndPage] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);

        // Calculate current week number based on a start date
        // const startDate = new Date("2025-04-04"); // Set this to when your first quiz started
        // const currentDate = new Date();
        // const diffTime = Math.abs(currentDate - startDate);
        // const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        // const weekNumber = Math.floor(diffDays / 7) + 1;
        const weekNumber = 1;

        console.log(`Fetching questions for week ${weekNumber}`);

        // Fetch questions for the calculated week using Supabase
        const { data: fetchedQuestions, error } = await supabase
          .from("questions")
          .select("*")
          .eq("week", weekNumber)
          .order("id");

        if (error) {
          console.error("Error fetching questions:", error);
          return;
        }

        const questions = fetchedQuestions || [];
        setQuestions(questions);
        setProgress(new Array(questions.length).fill(null));
      } catch (err) {
        console.error("Error fetching questions:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleAnswerSelection = async (answer) => {
    setSelectedAnswer(answer);

    const isCorrect =
      String(answer).trim() ===
      String(questions[currentQuestionIndex].correct_option).trim();

    const newProgress = [...progress];
    newProgress[currentQuestionIndex] = isCorrect ? "completed" : "incorrect";
    setProgress(newProgress);

    const buttons = document.querySelectorAll(".option-button button");
    buttons.forEach((button) => {
      if (
        button.textContent.trim() ===
        questions[currentQuestionIndex].options[answer]
      ) {
        button.classList.add(isCorrect ? "correct" : "incorrect");
      }
      if (
        !isCorrect &&
        button.textContent.trim() ===
          questions[currentQuestionIndex].options[
            questions[currentQuestionIndex].correct_option
          ]
      ) {
        button.classList.add("correct");
      }

      button.disabled = true;
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setSelectedAnswer(null);
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
      console.log("Setting showEndPage to true");
      setShowEndPage(true);
      // Prevent any default actions
    }
  };

  const handleCloseModal = () => {
    setShowEndPage(false);
    // Reset quiz or navigate away
  };

  const calculateScore = () => {
    const numCorrect = progress.filter((p) => p === "completed").length;
    return numCorrect + "/" + 5;
  };

  return (
    <div>
      <Navbar />
      {/* <h1>Weekly Quiz</h1> */}
      {questions.length > 0 && (
        <div className="quiz-container-wrapper">
          <div className="quiz-container">
            <h2 className="question-header">
              question #{currentQuestionIndex + 1}
            </h2>
            <div key={questions[currentQuestionIndex].id}>
              <h2 className="question-text">
                {questions[currentQuestionIndex].question}
              </h2>
              {Object.entries(
                questions[currentQuestionIndex].options || {}
              ).map(([key, value]) => (
                <div className="option-button" key={key}>
                  <button
                    onClick={() => handleAnswerSelection(key)}
                    disabled={selectedAnswer !== null}
                  >
                    {value}
                  </button>
                </div>
              ))}
              {selectedAnswer !== null && (
                <button className="next-button" onClick={handleNextQuestion}>
                  {currentQuestionIndex + 1 === questions.length
                    ? "See Results"
                    : "Next Question"}
                </button>
              )}
            </div>
          </div>
          <div className="step-container-wrapper">
            <div className="progress-steps">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`step ${
                    progress[index] ||
                    (index === currentQuestionIndex ? "current" : "")
                  }`}
                >
                  <div className="step-circle"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <EndPageModal
        show={showEndPage}
        onClose={handleCloseModal}
        score={calculateScore()}
      />
    </div>
  );
};

export default WeeklyQuiz;
