import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import "./EndPageModal.css"; // Make sure this file is in the same directory

// Simplified, guaranteed-to-work modal
const EndPageModal = ({
  show,
  onClose,
  score,
  gameType = "quiz",
  targetWord,
  gameStatus,
  guesses = [],
}) => {
  const [stats, setStats] = useState({ totalPlayed: 0, weeklyStreak: 0 });
  const [showCopiedMessage, setShowCopiedMessage] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Use this to make sure we only run side effects after component is mounted
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Calculate stats when show state changes
  useEffect(() => {
    if (show && mounted) {
      try {
        const today = new Date().toLocaleDateString("en-US");
        const storageKey =
          gameType === "wordle" ? "wordle-history" : "weekly-quiz-history";
        let history = JSON.parse(localStorage.getItem(storageKey)) || [];

        // Add today's game if it's not already there
        if (!history.find((entry) => entry.date === today)) {
          history.push({ date: today, score: score, status: gameStatus });
          localStorage.setItem(storageKey, JSON.stringify(history));
        }

        // Simple streak calculation
        let streak = 1;
        setStats({
          totalPlayed: history.length,
          weeklyStreak: Math.min(history.length, streak),
        });

        console.log("Modal is shown:", show);
        console.log("Stats calculated:", {
          totalPlayed: history.length,
          weeklyStreak: streak,
        });
      } catch (err) {
        console.error("Error calculating stats:", err);
        // Default values if there's an error
        setStats({ totalPlayed: 1, weeklyStreak: 1 });
      }
    }
  }, [show, mounted, gameType, score, gameStatus]);

  const generateWordlePattern = () => {
    if (gameType !== "wordle" || !guesses.length) return "";

    const pattern = guesses
      .map((guess) => {
        return guess
          .split("")
          .map((letter, index) => {
            if (letter === targetWord[index]) {
              return "🟩"; // Green - correct letter in correct position
            } else if (targetWord.includes(letter)) {
              return "🟨"; // Yellow - correct letter in wrong position
            } else {
              return "⬜"; // Gray - letter not in word
            }
          })
          .join("");
      })
      .join("\n");

    return pattern;
  };

  const handleShare = () => {
    let message;
    if (gameType === "wordle") {
      const status = gameStatus === "won" ? "solved" : "failed to solve";
      const pattern = generateWordlePattern();
      message = `Daily Trojan Wordle ${score}\n\n${pattern}\n\n${new Date().toLocaleDateString(
        "en-US"
      )}\nhttps://dailytrojan-wordle.vercel.app`;
    } else {
      message = `I got a ${score} on Daily Trojan's Weekly Quiz, can you beat me?\n${new Date().toLocaleDateString(
        "en-US"
      )}\nhttps://dailytrojan-quiz.vercel.app`;
    }

    try {
      navigator.clipboard.writeText(message);
      setShowCopiedMessage(true);
      setTimeout(() => setShowCopiedMessage(false), 3000);
    } catch (err) {
      console.error("Failed to copy:", err);
      alert("Failed to copy to clipboard");
    }
  };

  // Check if we should render the modal
  if (!show || !mounted) {
    return null;
  }

  // Direct DOM rendering - this part is crucial for fixing the issue
  const modalContent = (
    <div
      className="modal-overlay"
      onClick={(e) => {
        // Close when clicking the overlay (but not the content)
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      {showCopiedMessage && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "white",
            borderRadius: "10px",
            width: "25%",
            fontFamily: "Inter",
            fontWeight: "300",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            zIndex: 10000,
            textAlign: "center",
          }}
        >
          <p>Results copied to clipboard!</p>
        </div>
      )}

      <div
        className="modal-content"
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "10px",
          maxWidth: "400px",
          width: "90%",
          textAlign: "center",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "10px",
            right: "15px",
            background: "none",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
          }}
        >
          ×
        </button>

        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <img
            src={
              gameType === "wordle" ? "/assets/wordle.svg" : "/assets/quiz.svg"
            }
            alt="logo"
            style={{ width: "100px", height: "auto" }}
          />
        </div>
        <h2 style={{ fontStyle: "italic" }}>
          {gameType === "wordle"
            ? gameStatus === "won"
              ? "wordle solved!"
              : "wordle failed!"
            : "weekly quiz complete!"}
        </h2>
        {gameType === "wordle" && gameStatus === "lost" && (
          <p style={{ marginTop: "10px", color: "#666" }}>
            The word was: <strong>{targetWord}</strong>
          </p>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            margin: "20px 0",
          }}
        >
          <div>
            <strong style={{ display: "block", fontSize: "24px" }}>
              {stats.totalPlayed}
            </strong>
            <p>Games Played</p>
          </div>
          <div>
            <strong style={{ display: "block", fontSize: "24px" }}>
              {stats.weeklyStreak}
            </strong>
            <p>Weekly Streak</p>
          </div>
          <div>
            <strong style={{ display: "block", fontSize: "24px" }}>
              {score}
            </strong>
            <p>{gameType === "wordle" ? "Guesses Used" : "Your Score"}</p>
          </div>
        </div>

        <div style={{ marginTop: "20px" }}>
          <button className="share-button" onClick={handleShare}>
            Share Results
          </button>
        </div>

        <p style={{ marginTop: "20px", fontSize: "14px", color: "#555" }}>
          Help us improve the quiz!{" "}
          <a
            href="https://forms.gle/mFKtYHPWhAnNNKMV7"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#0056b3",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            Share feedback
          </a>
        </p>
      </div>
    </div>
  );

  // Use portal to render at the document body level
  return ReactDOM.createPortal(modalContent, document.body);
};

export default EndPageModal;
