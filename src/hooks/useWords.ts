import { useEffect, useState } from "react";
import type { Word } from "../types/word";

export function useWords(topicId: string) {
  const [words, setWords] = useState<Word[]>(() => {
    const saved = localStorage.getItem("words");
    if (!saved) {
      return [];
    }
    return JSON.parse(saved);
  });

  useEffect(() => {
    localStorage.words = JSON.stringify(words);
  }, [words]);

  const addWord = (word:Word) => {
    setWords(prev => [word, ...prev])
  }

  const deleteWord = (id: string) => {
    setWords(prev => prev.filter((topic) => topic.id !== id))
  }

  const editWord = (id: string, data: Partial<Word>) => {
    setWords(prev => prev.map(w => w.id === id ? {...w, ...data, updatedAt: new Date()} : w))
  }

  const filteredWords = words.filter(w => w.topicId === topicId)

  
  return { words: filteredWords, addWord, deleteWord, editWord }
}
