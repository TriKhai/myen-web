import { useNavigate, useParams } from "react-router-dom";
import { useTopics } from "../hooks/useTopics";
import { useWords } from "../hooks/useWords";
import { useState } from "react";
import type { CreateWordForm, Word } from "../types/word";
import { AddWordModal } from "../components/word/AddWordModal";
import { ArrowLeft, BookOpen, Plus } from "lucide-react";
import { WordCard } from "../components/word/WordCard";
import { EditWordModal } from "../components/word/EditWordModal";
import { WordDetailModal } from "../components/word/WordDetailModal";

export function TopicDetail() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  const { id } = useParams();
  const { topics } = useTopics();
  const { words, addWord, deleteWord, editWord } = useWords(id!);
  const [editingWord, setEditingWord] = useState<Word | null>(null);

  const navigate = useNavigate();

  const topic = topics.find((t) => t.id === id);

  const handleSubmit = (data: CreateWordForm) => {
    const newWord: Word = {
      id: Date.now().toString(),
      topicId: data.topicId,
      word: data.word,
      phonetic: data.phonetic,
      partOfSpeech: data.partOfSpeech,
      definition: data.definition,
      example: data.example,
      viMeaning: data.viMeaning,
      source: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      aiStatus: "PENDING",
    };

    addWord(newWord);
    setIsOpen(false);
  };

  const handleEdit = (id: string, data: CreateWordForm) => {
    editWord(id, data);
    setEditingWord(null);
  };

  if (!topic) return <div>Không tìm thấy topic</div>;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-black">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold flex-1">{topic.name}</h1>
      </div>

      {/* Stats */}
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-4">List có {words.length} từ</p>

        {/* Danh sách từ */}
        {words.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-2">📭</p>
            <p>Chưa có từ nào</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {words.map((w) => (
              <WordCard
                key={w.id}
                word={w}
                onDelete={deleteWord}
                onEdit={(w) => setEditingWord(w)}
                onView={(w) => setSelectedWord(w)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Nút thêm từ */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-500 text-white rounded-full w-14 h-14 text-2xl shadow-lg flex items-center justify-center"
      >
        <Plus size={20} />
      </button>

      <button
        onClick={() => navigate(`/topic/${id}/flashcard`)}
        className="fixed bottom-6 left-6 bg-green-500 text-white rounded-full w-14 h-14 shadow-lg flex items-center justify-center"
      >
        <BookOpen size={24} />
      </button>

      <AddWordModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
        topicId={id!}
      />

      <EditWordModal
        isOpen={editingWord !== null}
        onClose={() => setEditingWord(null)}
        onSubmit={handleEdit}
        word={editingWord!}
      />

      <WordDetailModal
        isOpen={selectedWord !== null}
        onClose={() => setSelectedWord(null)}
        word={selectedWord}
      />
    </div>
  );
}
