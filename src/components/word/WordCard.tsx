import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import type { Word } from "../../types/word";
import { useState } from "react";

type WordCardProps = {
  word: Word;
  onDelete: (id: string) => void;
  onEdit: (word: Word) => void;
  onView: (word: Word) => void;
};

export function WordCard({ word, onDelete, onEdit, onView }: WordCardProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleDelete = () => {
    if (window.confirm("Bạn chắc xóa chứ?")) {
      onDelete(word.id);
    }
  };

  return (
    <div
      key={word.id}
      onClick={() => onView(word)}
      className="relative bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-300"
    >
      <div className="absolute top-3 right-3 ">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowDropdown((prev) => !prev);
          }}
          className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <MoreVertical size={18} />
        </button>

        {showDropdown && (
          <div className="absolute right-0 top-8 bg-white dark:bg-gray-700 rounded-lg shadow-lg z-10 w-32  border border-gray-300 dark:border-gray-600">
            <button
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center gap-2 "
              onClick={(e) => {
                e.stopPropagation();
                onEdit(word);
                setShowDropdown(false);
              }}
            >
              <Pencil size={14} /> Sửa
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
                setShowDropdown(false);
              }}
              className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center gap-2 "
            >
              <Trash2 size={14} /> Xóa
            </button>
          </div>
        )}
      </div>

      <p className="font-bold text-base">{word.word}</p>
      {word.phonetic && (
        <p className="text-sm text-blue-500">{word.phonetic}</p>
      )}
      {word.viMeaning && (
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
          {word.viMeaning}
        </p>
      )}
      {word.example && word.example.length > 0 && (
        <p className="text-xs text-gray-400 mt-1 italic">"{word.example[0]}"</p>
      )}
    </div>
  );
}
