import type { Topic } from "../types/topic";

export const mockTopics: Topic[] = [
  {
    id: "1",
    name: "TOEIC Vocabulary",
    description: "Từ vựng luyện thi TOEIC",
    isPublic: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2", 
    name: "Daily English",
    description: "Từ vựng tiếng Anh hàng ngày",
    isPublic: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    name: "Business English",
    description: "Từ vựng tiếng Anh thương mại",
    isPublic: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]