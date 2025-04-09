import { BrowserRouter, Routes, Route } from "react-router-dom";

import GameStart from "./components/GameStart";
import WeeklyQuiz from "./components/WeeklyQuiz";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GameStart game="Quiz" />} />
        <Route path="/quiz" element={<div>{<WeeklyQuiz />}</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
