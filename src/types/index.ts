export interface Todo {
    id: string;
    title: string;
    completed: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
}