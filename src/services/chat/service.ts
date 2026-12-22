import { ApiClient } from '@/api';
import { ChatHealth, ChatResponse, CreateMessageFormData } from '@/core';
import { WithRetry } from '../token';

export const createChatService = (api: ApiClient, withRetry: WithRetry) => {

    const health = async (token: string): Promise<ChatHealth> => {
        return withRetry(token, (token) => api.get('/ai/health', { token }));
    }

    const createMessage = async (token: string, data: CreateMessageFormData): Promise<ChatResponse> => {
        const endpoint: string = '/ai/chat';
        return withRetry(token, (token) => api.post(endpoint, data, { token: token }));
    }

    return {
        health,
        createMessage,
    }

}

export type ChatService = ReturnType<typeof createChatService>;