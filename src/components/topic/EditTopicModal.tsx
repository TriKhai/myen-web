import { useEffect, useState } from "react";
import type { CreateTopicForm, Topic } from "../../types/topic";

type EditTopicModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (id: string, data: CreateTopicForm) => void;
  topic: Topic | null;
};

export function EditTopicModal({
  topic,
  isOpen,
  onClose,
  onSubmit,
}: EditTopicModalProps) {
  const [error, setError] = useState("");
  const [form, setForm] = useState<CreateTopicForm>({
    name: topic?.name ?? "",
    description: topic?.description ?? "",
  });

  useEffect(() => {
    if (topic) {
      setForm({
        name: topic?.name ?? "",
        description: topic?.description ?? "",
      });
    }
  }, [topic]);

  const handleSubmit = () => {
    if (!form.name.trim()) {
      setError("Tên topic không được để trống");
      return;
    }
    setError("");
    onSubmit(topic!.id, form);
  };

  if (!isOpen || !topic) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
        <div className="flex flex-col gap-4">
          <h2>Chỉnh sửa</h2>
          <input
            value={form.name}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, name: e.target.value }))
            }
            className="border rounded-lg p-2 w-full dark:bg-gray-700 dark:border-gray-600"
            placeholder="Tên topic"
          />
          {error && <p className="text-red-500 text-xs">{error}</p>}

          <textarea
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            className="border rounded-lg p-2 w-full dark:bg-gray-700 dark:border-gray-600"
            placeholder="Mô tả"
          />
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-semibold"
            >
              Hủy
            </button>
            <button
              onClick={handleSubmit}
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
