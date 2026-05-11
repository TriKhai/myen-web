import { useEffect, useState } from "react";
import type { Topic } from "../types/topic";
import { mockTopics } from "../data/mockTopics";

export function useTopics() {
    const [topics, setTopics] = useState<Topic[]>(() => {
        const savedTopics = localStorage.getItem('topics')
        if (!savedTopics) {
            // return []
            return mockTopics;
        }
        return JSON.parse(savedTopics)
    })

    useEffect(() => {
        localStorage.topics = JSON.stringify(topics)
    }, [topics])

    const addTopic = (topic:Topic) => {
        setTopics(prev => [topic, ...prev])
    }

    const deleteTopic = (id:string) => {
        setTopics(prev => prev.filter((topic) => topic.id !== id))
    }

    const editTopic = (id:string, data: Partial<Topic>) => {
        setTopics(prev => prev.map(t => t.id === id ? { ...t, ...data, updatedAt: new Date() } : t))
    }

    return {topics, addTopic, deleteTopic, editTopic}
}