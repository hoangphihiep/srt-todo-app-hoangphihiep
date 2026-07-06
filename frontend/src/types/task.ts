export interface Task {
    id: number;
    title: string;
    description: string;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface TaskRequest {
    title: string;
    description: string;
}