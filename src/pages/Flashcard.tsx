import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useWords } from "../hooks/useWords";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

export function FlashCard() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const { id } = useParams();
  const { words } = useWords(id!);

  const currentWord = words[index];

  const goNext = () => {
    setIndex((prev) => (prev + 1) % words.length);
    setIsFlipped(false);
  };

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + words.length) % words.length);
    setIsFlipped(false);
  };

  if (!currentWord) return <div>Không có từ vựng nào</div>;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-gray-500">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold flex-1">Flashcard</h1>
        <span className="text-sm text-gray-400">
          {index + 1} / {words.length}
        </span>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center p-6">
        {isFlipped ? (
          <div
            onClick={() => setIsFlipped(false)}
            className="w-full max-w-sm min-h-64 bg-black text-white rounded-2xl p-8 flex flex-col gap-4 shadow-xl cursor-pointer"
          >
            <p className="text-2xl font-bold">{currentWord.viMeaning}</p>
            <p className="text-blue-200 text-sm">{currentWord.phonetic}</p>
            <p className="text-blue-100 text-sm italic">
              "{currentWord.example}"
            </p>
          </div>
        ) : (
          <div
            onClick={() => setIsFlipped(true)}
            className="w-full max-w-sm min-h-64 bg-white dark:bg-gray-800 rounded-2xl p-8 flex flex-col items-center justify-center border border-gray-300 cursor-pointer"
          >
            <p className="text-3xl font-bold">{currentWord.word}</p>
            <p className="text-gray-400 text-sm mt-2">Nhấn để xem nghĩa</p>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="p-6 flex gap-4">
        <button
          onClick={goPrev}
          className="flex-1 py-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-300 font-semibold flex items-center justify-center gap-2"
        >
          <ChevronLeft size={20} /> Trước
        </button>
        <button
          onClick={goNext}
          className="flex-1 py-3 bg-black text-white rounded-xl border border-white font-semibold flex items-center justify-center gap-2"
        >
          Tiếp <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
