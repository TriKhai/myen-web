import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { TopicDetail } from "./pages/TopicDetail";
import { FlashCard } from "./pages/Flashcard";

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/topic/:id" element={<TopicDetail />} />
        <Route path="/topic/:id/flashcard" element={<FlashCard />} />
      </Routes>
    </>
  );
}

export default App;
