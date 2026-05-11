import { useNavigate } from "react-router-dom";
import type { Topic } from "../../types/topic";
import { useState } from "react";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";

type TopicCardProps = {
  topic: Topic;
  onDelete: (id: string) => void;
  onEdit: (topic: Topic) => void;
};

export function TopicCard({ topic, onDelete, onEdit }: TopicCardProps) {
  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div
      className="relative border border-gray-300 rounded-xl p-4 bg-white dark:bg-gray-800 flex flex-col gap-2"
      onClick={() => navigate(`/topic/${topic.id}`)}
    >
      <div className="absolute top-3 right-3">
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
                onEdit(topic);
                setShowDropdown(false);
              }}
            >
              <Pencil size={14} /> Sửa
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(topic.id);
              }}
              className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center gap-2 "
            >
              <Trash2 size={14} /> Xóa
            </button>
          </div>
        )}
      </div>

      <h2 className="text-lg font-bold">{topic.name}</h2>
      <p className="text-sm text-gray-500">{topic.description ? topic.description : 'Chưa mô tả'}</p>
      <div className="flex gap-2">
        <p className="text-xs text-gray-400">
          Ngày tạo: {new Date(topic.createdAt).toLocaleDateString("vi-VN")}
        </p>

        <p className="text-xs text-gray-400">
          Ngày chỉnh: {new Date(topic.updatedAt).toLocaleDateString("vi-VN")}
        </p>
      </div>
    </div>
  );
}
