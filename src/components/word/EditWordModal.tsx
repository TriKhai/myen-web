import { useEffect, useState } from "react";
import type { CreateWordForm, Word } from "../../types/word";
import { Plus, Trash2, X } from "lucide-react";

type EditWordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (id: string, data: CreateWordForm) => void;
  word: Word | null;
};

export function EditWordModal({
  isOpen,
  onClose,
  onSubmit,
  word,
}: EditWordModalProps) {
  const [form, setForm] = useState<CreateWordForm>({
    topicId: word?.topicId ?? "",
    word: word?.word ?? "",
    phonetic: word?.phonetic ?? "",
    partOfSpeech: word?.partOfSpeech ?? "",
    definition: word?.definition ?? "",
    example: word?.example ?? [],
    viMeaning: word?.viMeaning ?? "",
    source: word?.source ?? "user",
  });

  useEffect(() => {
    if (word) {
      setForm({
        topicId: word.topicId ?? "",
        word: word.word ?? "",
        phonetic: word.phonetic ?? "",
        partOfSpeech: word.partOfSpeech ?? "",
        definition: word.definition ?? "",
        example: word.example ?? [],
        viMeaning: word.viMeaning ?? "",
        source: word.source ?? "user",
      });
    }
  }, [word]);

  const handleAddExample = () => {
    setForm((prev) => ({ ...prev, example: [...(prev.example ?? []), ""] }));
  };

  const handleChangeExample = (index: number, value: string) => {
    setForm((prev) => {
      const updated = [...(prev.example ?? [])];
      updated[index] = value;
      return { ...prev, example: updated };
    });
  };

  const handleRemoveExample = (index: number) => {
    setForm((prev) => {
      const updated = [...(prev.example ?? [])];
      updated.splice(index, 1);
      return { ...prev, example: updated };
    });
  };

  if (!isOpen || !word) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Chỉnh sửa từ</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {[
            { key: "word", label: "Từ tiếng Anh *" },
            { key: "phonetic", label: "Phiên âm" },
            { key: "viMeaning", label: "Nghĩa tiếng Việt" },
            { key: "definition", label: "Định nghĩa tiếng Anh" },
          ].map((field) => (
            <div key={field.key} className="flex flex-col gap-1">
              <label className="text-sm font-medium">{field.label}</label>
              <input
                value={(form[field.key as keyof CreateWordForm] as string) || ""}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [field.key]: e.target.value }))
                }
                className="border rounded-lg p-2 dark:bg-gray-700"
              />
            </div>
          ))}

          {/* Example mảng */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Câu ví dụ</label>
            <div className="flex flex-col gap-2">
              {(form.example ?? []).map((ex, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    value={ex}
                    onChange={(e) => handleChangeExample(i, e.target.value)}
                    className="border rounded-lg p-2 dark:bg-gray-700 flex-1"
                    placeholder={`Ví dụ ${i + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveExample(i)}
                    className="text-red-400 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddExample}
                className="flex items-center gap-1 text-sm text-blue-500 hover:text-blue-700 w-fit"
              >
                <Plus size={14} /> Thêm ví dụ
              </button>
            </div>
          </div>

          {/* Loại từ */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Loại từ</label>
            <div className="flex flex-wrap gap-2">
              {["Noun", "Verb", "Adjective", "Adverb", "Phrase", "Other"].map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, partOfSpeech: pos }))}
                  className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors
                    ${form.partOfSpeech === pos
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-white dark:bg-gray-700 border-gray-300 text-gray-600 dark:text-gray-300"
                    }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 font-semibold"
            >
              Hủy
            </button>
            <button
              onClick={() => onSubmit(word.id, form)}
              className="flex-1 py-2 rounded-lg bg-blue-500 text-white font-semibold"
            >
              Lưu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}