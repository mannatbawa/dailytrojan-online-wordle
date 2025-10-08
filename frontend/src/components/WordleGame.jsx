import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import EndPageModal from "./EndPageModal";
import "./WordleGame.css";

const WordleGame = () => {
  const TARGET_WORD = "DULCE";
  const MAX_ATTEMPTS = 6;
  const WORD_LENGTH = 5;

  // Official Wordle word validation using a more comprehensive approach
  const isValidWord = async (word) => {
    // For now, we'll use a more comprehensive hardcoded list
    // In a production app, you'd want to use a proper dictionary API
    const COMMON_WORDS = new Set([
      "DULCE",
      "ABOUT",
      "ABOVE",
      "ABUSE",
      "ACTOR",
      "ACUTE",
      "ADMIT",
      "ADOPT",
      "ADULT",
      "AFTER",
      "AGAIN",
      "AGENT",
      "AGREE",
      "AHEAD",
      "ALARM",
      "ALBUM",
      "ALERT",
      "ALIEN",
      "ALIGN",
      "ALIKE",
      "ALIVE",
      "ALLOW",
      "ALONE",
      "ALONG",
      "ALTER",
      "AMONG",
      "ANGER",
      "ANGLE",
      "ANGRY",
      "APART",
      "APPLE",
      "APPLY",
      "ARENA",
      "ARGUE",
      "ARISE",
      "ARRAY",
      "ASIDE",
      "ASSET",
      "AVOID",
      "AWAKE",
      "AWARD",
      "AWARE",
      "BADLY",
      "BAKER",
      "BASES",
      "BASIC",
      "BEACH",
      "BEGAN",
      "BEGIN",
      "BEING",
      "BELOW",
      "BENCH",
      "BILLY",
      "BIRTH",
      "BLACK",
      "BLAME",
      "BLANK",
      "BLIND",
      "BLOCK",
      "BLOOD",
      "BOARD",
      "BOOST",
      "BOOTH",
      "BOUND",
      "BRAIN",
      "BRAND",
      "BRASS",
      "BRAVE",
      "BREAD",
      "BREAK",
      "BREED",
      "BRIEF",
      "BRING",
      "BROAD",
      "BROKE",
      "BUILD",
      "BUILT",
      "BUYER",
      "CABLE",
      "CALIF",
      "CARRY",
      "CATCH",
      "CAUSE",
      "CHAIN",
      "CHAIR",
      "CHAOS",
      "CHARM",
      "CHART",
      "CHASE",
      "CHEAP",
      "CHECK",
      "CHEST",
      "CHIEF",
      "CHILD",
      "CHINA",
      "CHOSE",
      "CIVIL",
      "CLAIM",
      "CLASS",
      "CLEAN",
      "CLEAR",
      "CLICK",
      "CLIMB",
      "CLOCK",
      "CLONE",
      "CLOSE",
      "CLOUD",
      "COACH",
      "COAST",
      "COULD",
      "COUNT",
      "COURT",
      "COVER",
      "CRAFT",
      "CRASH",
      "CRAZY",
      "CREAM",
      "CRIME",
      "CROSS",
      "CROWD",
      "CRONE",
      "CRUDE",
      "CURVE",
      "CYCLE",
      "DAILY",
      "DANCE",
      "DATED",
      "DEALT",
      "DEATH",
      "DEBUT",
      "DELAY",
      "DEPTH",
      "DOING",
      "DOUBT",
      "DOZEN",
      "DRAFT",
      "DRAMA",
      "DRANK",
      "DRAWN",
      "DREAM",
      "DRESS",
      "DRILL",
      "DRINK",
      "DRIVE",
      "DRONE",
      "DROVE",
      "DROWN",
      "DYING",
      "EAGER",
      "EARLY",
      "EARTH",
      "EIGHT",
      "ELITE",
      "EMPTY",
      "ENEMY",
      "ENJOY",
      "ENTER",
      "ENTRY",
      "EQUAL",
      "ERROR",
      "EVENT",
      "EVERY",
      "EXACT",
      "EXIST",
      "EXTRA",
      "FAITH",
      "FALSE",
      "FAULT",
      "FIBER",
      "FIELD",
      "FIFTH",
      "FIFTY",
      "FIGHT",
      "FINAL",
      "FIRST",
      "FIXED",
      "FLASH",
      "FLEET",
      "FLOOR",
      "FLUID",
      "FOCUS",
      "FORCE",
      "FORTH",
      "FORTY",
      "FORUM",
      "FOUND",
      "FRAME",
      "FRANK",
      "FRAUD",
      "FRESH",
      "FRONT",
      "FROST",
      "FRUIT",
      "FROWN",
      "FULLY",
      "FUNNY",
      "GIANT",
      "GIVEN",
      "GLASS",
      "GLOBE",
      "GOING",
      "GRACE",
      "GRADE",
      "GRAND",
      "GRANT",
      "GRASS",
      "GRAVE",
      "GREAT",
      "GREEN",
      "GROAN",
      "GROSS",
      "GROUP",
      "GROWN",
      "GUARD",
      "GUESS",
      "GUEST",
      "GUIDE",
      "HAPPY",
      "HARRY",
      "HEART",
      "HEAVY",
      "HELLO",
      "HORSE",
      "HOTEL",
      "HOUSE",
      "HUMAN",
      "IDEAL",
      "IMAGE",
      "INDEX",
      "INNER",
      "INPUT",
      "ISSUE",
      "JAPAN",
      "JIMMY",
      "JOINT",
      "JONES",
      "JUDGE",
      "LABEL",
      "LARGE",
      "LASER",
      "LATER",
      "LAUGH",
      "LAYER",
      "LEARN",
      "LEASE",
      "LEAST",
      "LEAVE",
      "LEGAL",
      "LEVEL",
      "LEWIS",
      "LIGHT",
      "LIMIT",
      "LINKS",
      "LIVES",
      "LOCAL",
      "LOOSE",
      "LOWER",
      "LUCKY",
      "LUNCH",
      "LYING",
      "MAGIC",
      "MAJOR",
      "MAKER",
      "MARCH",
      "MARIA",
      "MATCH",
      "MAYBE",
      "MAYOR",
      "MEANT",
      "MEDIA",
      "METAL",
      "MIGHT",
      "MINOR",
      "MINUS",
      "MIXED",
      "MODEL",
      "MONEY",
      "MONTH",
      "MORAL",
      "MOTOR",
      "MOUNT",
      "MOUSE",
      "MOUTH",
      "MOVED",
      "MOVIE",
      "MUSIC",
      "NEEDS",
      "NEVER",
      "NEWLY",
      "NIGHT",
      "NOISE",
      "NORTH",
      "NOTED",
      "NOVEL",
      "NURSE",
      "OCCUR",
      "OCEAN",
      "OFFER",
      "OFTEN",
      "ORDER",
      "OTHER",
      "OUGHT",
      "PAINT",
      "PANEL",
      "PAPER",
      "PARTY",
      "PEACE",
      "PETER",
      "PHASE",
      "PHONE",
      "PHOTO",
      "PIANO",
      "PIECE",
      "PILOT",
      "PITCH",
      "PLACE",
      "PLAIN",
      "PLANE",
      "PLANT",
      "PLATE",
      "PLAZA",
      "PLOT",
      "PLUG",
      "PLUS",
      "POINT",
      "POUND",
      "POWER",
      "PRESS",
      "PRICE",
      "PRIDE",
      "PRIME",
      "PRINT",
      "PRIOR",
      "PRIZE",
      "PROOF",
      "PROUD",
      "PROVE",
      "PRONE",
      "QUEEN",
      "QUICK",
      "QUIET",
      "QUITE",
      "RADIO",
      "RAISE",
      "RANGE",
      "RAPID",
      "RATIO",
      "REACH",
      "READY",
      "REALM",
      "REBEL",
      "REFER",
      "RELAX",
      "REPAY",
      "REPLY",
      "RIGID",
      "RIVER",
      "ROBIN",
      "ROGER",
      "ROMAN",
      "ROUGH",
      "ROUND",
      "ROUTE",
      "ROYAL",
      "RURAL",
      "SCALE",
      "SCENE",
      "SCOPE",
      "SCORE",
      "SENSE",
      "SERVE",
      "SETUP",
      "SEVEN",
      "SHALL",
      "SHAPE",
      "SHARE",
      "SHARP",
      "SHEET",
      "SHELF",
      "SHELL",
      "SHIFT",
      "SHINE",
      "SHIRT",
      "SHOCK",
      "SHOOT",
      "SHORT",
      "SIDED",
      "SIGHT",
      "SILLY",
      "SINCE",
      "SIXTY",
      "SIZED",
      "SKILL",
      "SLEEP",
      "SLIDE",
      "SMALL",
      "SMART",
      "SMILE",
      "SMITH",
      "SMOKE",
      "SNAKE",
      "SNOW",
      "SOLAR",
      "SOLID",
      "SOLVE",
      "SORRY",
      "SOUND",
      "SOUTH",
      "SPACE",
      "SPARE",
      "SPEAK",
      "SPEED",
      "SPEND",
      "SPENT",
      "SPLIT",
      "SPOKE",
      "SPORT",
      "STAFF",
      "STAGE",
      "STAKE",
      "STAND",
      "START",
      "STATE",
      "STEAM",
      "STEEL",
      "STEEP",
      "STEER",
      "STEPS",
      "STICK",
      "STILL",
      "STOCK",
      "STONE",
      "STOOD",
      "STORE",
      "STORM",
      "STORY",
      "STRIP",
      "STUCK",
      "STUDY",
      "STUFF",
      "STYLE",
      "SUGAR",
      "SUITE",
      "SUPER",
      "SWEET",
      "TABLE",
      "TAKEN",
      "TASTE",
      "TAXES",
      "TEACH",
      "TEETH",
      "TERRY",
      "TEXAS",
      "THANK",
      "THEFT",
      "THEIR",
      "THEME",
      "THERE",
      "THESE",
      "THICK",
      "THING",
      "THINK",
      "THIRD",
      "THOSE",
      "THREE",
      "THREW",
      "THROW",
      "THUMB",
      "TIGHT",
      "TIMER",
      "TIMES",
      "TITLE",
      "TODAY",
      "TOPIC",
      "TOTAL",
      "TOUCH",
      "TOUGH",
      "TOWER",
      "TRACK",
      "TRADE",
      "TRAIN",
      "TREAT",
      "TREND",
      "TRIAL",
      "TRIBE",
      "TRICK",
      "TRIED",
      "TRIES",
      "TRUCK",
      "TRULY",
      "TRUNK",
      "TRUST",
      "TRUTH",
      "TWICE",
      "TWIST",
      "TYLER",
      "TYPES",
      "UNCLE",
      "UNDER",
      "UNDUE",
      "UNION",
      "UNITY",
      "UNTIL",
      "UPPER",
      "UPSET",
      "URBAN",
      "USAGE",
      "USUAL",
      "VALID",
      "VALUE",
      "VIDEO",
      "VIRUS",
      "VISIT",
      "VITAL",
      "VOCAL",
      "WASTE",
      "WATCH",
      "WATER",
      "WAVES",
      "WAYS",
      "WEIRD",
      "WELSH",
      "WHEEL",
      "WHERE",
      "WHICH",
      "WHILE",
      "WHITE",
      "WHOLE",
      "WHOSE",
      "WOMAN",
      "WOMEN",
      "WORLD",
      "WORRY",
      "WORSE",
      "WORST",
      "WORTH",
      "WOULD",
      "WRITE",
      "WRONG",
      "WROTE",
      "YOUNG",
      "YOUTH",
      "ZONES",
      "ADIEU",
      "AUDIO",
      "CRONE",
      "DRONE",
      "PRONE",
      "GROAN",
      "BROWN",
      "CROWN",
      "FROWN",
      "GROWN",
      "THROWN",
      "SHOWN",
      "KNOWN",
      "BLOWN",
      "FLOWN",
      "OWNED",
      "BONED",
      "CONED",
      "HONED",
      "TONED",
      "ZONED",
      "BONER",
      "LONER",
      "GONER",
      "HONER",
      "TONER",
      "ZONER",
      "BONES",
      "CONES",
      "HONES",
      "TONES",
      "BRIGHT",
      "FLIGHT",
      "HEIGHT",
      "WEIGHT",
      "RIGHT",
    ]);

    return COMMON_WORDS.has(word.toUpperCase());
  };

  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameStatus, setGameStatus] = useState("playing"); // "playing", "won", "lost"
  const [showEndPage, setShowEndPage] = useState(false);
  const [keyboardState, setKeyboardState] = useState({});
  const [animatingCells, setAnimatingCells] = useState(new Set());
  const [bouncingCells, setBouncingCells] = useState(new Set());
  const [shakingCells, setShakingCells] = useState(new Set());

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (gameStatus !== "playing") return;

      const key = event.key.toUpperCase();

      if (key === "ENTER" && currentGuess.length === WORD_LENGTH) {
        handleSubmitGuess();
      } else if (key === "BACKSPACE") {
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (key.match(/[A-Z]/) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((prev) => prev + key);

        // Add bounce animation for the current cell
        const currentRowIndex = guesses.length;
        const currentColIndex = currentGuess.length;
        const cellKey = `${currentRowIndex}-${currentColIndex}`;
        setBouncingCells(new Set([cellKey]));

        setTimeout(() => {
          setBouncingCells(new Set());
        }, 200);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentGuess, gameStatus]);

  const handleSubmitGuess = async () => {
    if (currentGuess.length !== WORD_LENGTH) return;

    // Check if word is valid
    const isValid = await isValidWord(currentGuess);
    if (!isValid) {
      // Shake the current row
      const currentRowIndex = guesses.length;
      const newShakingCells = new Set();
      for (let i = 0; i < WORD_LENGTH; i++) {
        newShakingCells.add(`${currentRowIndex}-${i}`);
      }
      setShakingCells(newShakingCells);

      // Remove shake animation after it completes
      setTimeout(() => {
        setShakingCells(new Set());
      }, 500);
      return;
    }

    const newGuesses = [...guesses, currentGuess];
    setGuesses(newGuesses);

    // Trigger flip animation for the current row with staggered timing
    const currentRowIndex = guesses.length;
    const newAnimatingCells = new Set();

    for (let i = 0; i < WORD_LENGTH; i++) {
      setTimeout(() => {
        setAnimatingCells(
          (prev) => new Set([...prev, `${currentRowIndex}-${i}`])
        );

        // Remove animation class after animation completes
        setTimeout(() => {
          setAnimatingCells((prev) => {
            const newSet = new Set(prev);
            newSet.delete(`${currentRowIndex}-${i}`);
            return newSet;
          });
        }, 600);
      }, i * 100); // 100ms delay between each cell
    }

    // Check if won
    if (currentGuess === TARGET_WORD) {
      setGameStatus("won");
      setCurrentGuess(""); // Clear the current guess
      setTimeout(() => setShowEndPage(true), 1500);
      return;
    }

    // Check if lost
    if (newGuesses.length >= MAX_ATTEMPTS) {
      setGameStatus("lost");
      setCurrentGuess(""); // Clear the current guess
      setTimeout(() => setShowEndPage(true), 1500);
      return;
    }

    // Update keyboard state
    updateKeyboardState(currentGuess);
    setCurrentGuess("");
  };

  const updateKeyboardState = (guess) => {
    const newKeyboardState = { ...keyboardState };

    for (let i = 0; i < guess.length; i++) {
      const letter = guess[i];
      const targetLetter = TARGET_WORD[i];

      if (letter === targetLetter) {
        newKeyboardState[letter] = "correct";
      } else if (TARGET_WORD.includes(letter)) {
        newKeyboardState[letter] = "present";
      } else {
        newKeyboardState[letter] = "absent";
      }
    }

    setKeyboardState(newKeyboardState);
  };

  const getLetterStatus = (letter, position) => {
    if (letter === TARGET_WORD[position]) {
      return "correct";
    } else if (TARGET_WORD.includes(letter)) {
      return "present";
    } else {
      return "absent";
    }
  };

  const handleCloseModal = () => {
    setShowEndPage(false);
    // Reset game
    setGuesses([]);
    setCurrentGuess("");
    setGameStatus("playing");
    setKeyboardState({});
    setAnimatingCells(new Set());
    setBouncingCells(new Set());
    setShakingCells(new Set());
  };

  const renderGrid = () => {
    const rows = [];

    for (let row = 0; row < MAX_ATTEMPTS; row++) {
      const cells = [];

      for (let col = 0; col < WORD_LENGTH; col++) {
        let content = "";
        let status = "";

        if (row < guesses.length) {
          content = guesses[row][col];
          status = getLetterStatus(guesses[row][col], col);
        } else if (row === guesses.length && col < currentGuess.length) {
          content = currentGuess[col];
        }

        const cellKey = `${row}-${col}`;
        const isAnimating = animatingCells.has(cellKey);
        const isBouncing = bouncingCells.has(cellKey);
        const isShaking = shakingCells.has(cellKey);

        cells.push(
          <div
            key={col}
            className={`cell ${status} ${isAnimating ? "flip" : ""} ${
              isBouncing ? "bounce" : ""
            } ${isShaking ? "shake" : ""}`}
          >
            {content}
          </div>
        );
      }

      rows.push(
        <div key={row} className="row">
          {cells}
        </div>
      );
    }

    return rows;
  };

  const renderKeyboard = () => {
    const keyboardRows = [
      ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
      ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
      ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
    ];

    return (
      <div className="keyboard">
        {keyboardRows.map((row, rowIndex) => (
          <div key={rowIndex} className="keyboard-row">
            {row.map((key) => (
              <button
                key={key}
                className={`key ${keyboardState[key] || ""}`}
                onClick={() => handleKeyClick(key)}
                disabled={gameStatus !== "playing"}
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            ))}
          </div>
        ))}
      </div>
    );
  };

  const handleKeyClick = (key) => {
    if (gameStatus !== "playing") return;

    if (key === "ENTER" && currentGuess.length === WORD_LENGTH) {
      handleSubmitGuess();
    } else if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (key.match(/[A-Z]/) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((prev) => prev + key);

      // Add bounce animation for the current cell
      const currentRowIndex = guesses.length;
      const currentColIndex = currentGuess.length;
      const cellKey = `${currentRowIndex}-${currentColIndex}`;
      setBouncingCells(new Set([cellKey]));

      setTimeout(() => {
        setBouncingCells(new Set());
      }, 200);
    }
  };

  const getScore = () => {
    if (gameStatus === "won") {
      return `${guesses.length}/${MAX_ATTEMPTS}`;
    } else {
      return "X/6";
    }
  };

  return (
    <div>
      <Navbar />
      <div className="wordle-container">
        <h1 className="wordle-title">wordle</h1>
        <div className="game-grid">{renderGrid()}</div>
        {renderKeyboard()}
      </div>

      <EndPageModal
        show={showEndPage}
        onClose={handleCloseModal}
        score={getScore()}
        gameType="wordle"
        targetWord={TARGET_WORD}
        gameStatus={gameStatus}
        guesses={guesses}
      />
    </div>
  );
};

export default WordleGame;
