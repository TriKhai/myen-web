import { useState } from "react";
import type { CreateWordForm } from "../../types/word";
import { PenLine, Plus, Search, Sparkles, Trash2, X } from "lucide-react";

type AddWordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateWordForm) => void;
  topicId: string;
};

export function AddWordModal({
  isOpen,
  onClose,
  onSubmit,
  topicId,
}: AddWordModalProps) {
  const [form, setForm] = useState<CreateWordForm>({
    topicId: topicId,
    word: "",
    phonetic: "",
    partOfSpeech: "",
    definition: "",
    example: [],
    viMeaning: "",
    source: "",
  });
  const [mode, setMode] = useState<"ai" | "manual">("manual");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [aiResult, setAiResult] = useState(false);
  const apiKey = import.meta.env.VITE_GROQ_API_KEY

  const handleLookup = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "system",
                content: `Bạn là trợ lý học tiếng Anh. Khi nhận được 1 từ tiếng Anh, trả về JSON với cấu trúc sau:
                {"word":"từ gốc","phonetic":"phiên âm IPA","partOfSpeech":"Noun/Verb/Adjective/Adverb/Phrase/Other","definition":"định nghĩa tiếng Anh ngắn gọn","viMeaning":"nghĩa tiếng Việt","example":["câu ví dụ 1","câu ví dụ 2","câu ví dụ 3"]}
                example phải là mảng string. Chỉ trả về JSON hợp lệ, không có markdown, không có backtick, không giải thích thêm, từ vựng và ví dụ là trong tình ngữ cảnh TOEIC.`,
              },
              { role: "user", content: form.word },
            ],
            response_format: { type: "json_object" },
          }),
        },
      );

      const data = await response.json();
      const text = data.choices[0].message.content;
      const clean = text.replace(/```json\s*/gi, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(clean);

      // Đảm bảo example luôn là mảng
      if (typeof parsed.example === "string") {
        parsed.example = [parsed.example];
      } else if (!Array.isArray(parsed.example)) {
        parsed.example = [];
      }

      setForm((prev) => ({ ...prev, ...parsed }));
      setAiResult(true);
    } catch (error) {
      console.error("Lookup error:", error);
      alert("Không thể tra từ. Vui lòng thử lại hoặc nhập thủ công.");
    } finally {
      setLoading(false);
    }
  };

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

  const handleSubmit = () => {
    if (!form.word.trim()) {
      setError("Từ tiếng Anh không được để trống");
      return;
    }
    setError("");
    onSubmit({ ...form, source: "user" });
  };

  if (!isOpen) return null;

  const exampleFields = (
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
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Thêm từ mới</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        {/* Tab */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setMode("manual")}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold ${mode === "manual" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700"} flex items-center justify-center gap-2`}
          >
            <PenLine size={24} /> Thủ công
          </button>
          <button
            onClick={() => setMode("ai")}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold ${mode === "ai" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700"} flex items-center justify-center gap-2`}
          >
            <Sparkles size={24} /> AI tự động
          </button>
        </div>

        {mode === "ai" ? (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Từ tiếng Anh</label>
              <input
                value={form.word}
                onChange={(e) => setForm((prev) => ({ ...prev, word: e.target.value }))}
                className="border rounded-lg p-2 dark:bg-gray-700"
                placeholder="vd: serendipity"
              />
            </div>
            <button
              className="bg-blue-500 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
              onClick={handleLookup}
              disabled={loading || !form.word}
            >
              <Search size={16} /> {loading ? "Đang tra..." : "Tra từ"}
            </button>

            {aiResult && (
              <div className="flex flex-col gap-4 mt-4 border-t pt-4">
                {[
                  { key: "phonetic", label: "Phiên âm" },
                  { key: "viMeaning", label: "Nghĩa tiếng Việt" },
                  { key: "definition", label: "Định nghĩa" },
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
                {exampleFields}

                <button
                  onClick={() => onSubmit({ ...form, source: "ai" })}
                  className="bg-green-500 text-white py-2 rounded-lg font-semibold"
                >
                  Thêm từ
                </button>
              </div>
            )}
          </div>
        ) : (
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
            {exampleFields}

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

            {error && <p className="text-red-500 text-xs">{error}</p>}
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white py-2 rounded-lg font-semibold mt-2"
            >
              Thêm từ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}