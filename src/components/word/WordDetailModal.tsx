import { X } from "lucide-react";
import type { Word } from "../../types/word";

type WordDetailModalProps = {
  isOpen: boolean;
  onClose: () => void;
  word: Word | null;
};

export function WordDetailModal({
  isOpen,
  onClose,
  word,
}: WordDetailModalProps) {
  if (!isOpen || !word) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">{word.word}</h2>
            {word.phonetic && (
              <p className="text-blue-500 text-sm">{word.phonetic}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 self-start"
          >
            <X size={24} />
          </button>
        </div>

        {/* Badge loại từ */}
        {word.partOfSpeech && (
          <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
            {word.partOfSpeech}
          </span>
        )}

        {/* Nghĩa */}
        {word.viMeaning && (
          <div className="mt-4">
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Nghĩa tiếng Việt
            </p>
            <p className="text-gray-700 dark:text-gray-200">{word.viMeaning}</p>
          </div>
        )}

        {/* Định nghĩa */}
        {word.definition && (
          <div className="mt-4">
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Định nghĩa
            </p>
            <p className="text-gray-700 dark:text-gray-200">
              {word.definition}
            </p>
          </div>
        )}

        {/* Ví dụ */}
        {word.example && word.example.length > 0 && (
          <div className="mt-4">
            <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
              Ví dụ
            </p>
            <div className="flex flex-col gap-1">
              {word.example.map((ex, i) => (
                <p key={i} className="text-gray-600 dark:text-gray-300 italic">
                  "{ex}"
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
