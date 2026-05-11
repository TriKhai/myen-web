export type Topic = {
    id: string,
    name: string,
    description: string,
    isPublic: boolean,
    createdAt: Date,
    updatedAt: Date,
}

export type CreateTopicForm = {
    name: string,
    description: string,
}
