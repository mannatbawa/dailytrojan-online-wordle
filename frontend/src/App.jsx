import { BrowserRouter, Routes, Route } from "react-router-dom";

import GameStart from "./components/GameStart";
import WordleGame from "./components/WordleGame";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GameStart game="Wordle" />} />
        <Route path="/wordle" element={<div>{<WordleGame />}</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
