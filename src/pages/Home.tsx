import { useState } from "react";
import { Header } from "../components/Header";
import { TopicCard } from "../components/topic/TopicCard";
import { useTheme } from "../hooks/useTheme";
import { useTopics } from "../hooks/useTopics";
import type { CreateTopicForm, Topic } from "../types/topic";
import { CreateTopicModal } from "../components/topic/CreateTopicModal";
import { EditTopicModal } from "../components/topic/EditTopicModal";
import { Plus } from "lucide-react";

export function Home() {
  const { theme, toggleTheme } = useTheme();
  const { topics, addTopic, deleteTopic, editTopic } = useTopics();
  const [isOpen, setIsOpen] = useState(false);
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);

  const handleSubmit = (data: CreateTopicForm) => {
    const newTopic: Topic = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      createdAt: new Date(),
      updatedAt: new Date(),
      isPublic: true,
    };

    addTopic(newTopic);
    setIsOpen(false);
  };

  const handleEdit = (id: string, data: CreateTopicForm) => {
    editTopic(id, data);
    setEditingTopic(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <div className="flex justify-between items-center p-4">
        <h2>Danh sách List</h2>
      </div>

      {topics.length === 0 ? (
        <div>Chưa có topic nào</div>
      ) : (
        <div className="flex flex-col gap-4 p-4">
          {topics.map((topic) => (
            <TopicCard
              topic={topic}
              onDelete={deleteTopic}
              key={topic.id}
              onEdit={(topic) => setEditingTopic(topic)}
            />
          ))}
        </div>
      )}

      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-500 text-white rounded-full w-14 h-14 text-2xl shadow-lg flex items-center justify-center"
      >
        <Plus size={20} />
      </button>

      <CreateTopicModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
      />

      <EditTopicModal
        isOpen={editingTopic !== null}
        onClose={() => setEditingTopic(null)}
        onSubmit={handleEdit}
        topic={editingTopic!}
      />
    </div>
  );
}
