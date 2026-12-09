import { ApiClient } from '@/api';
import { ChatResponse, CreateMessageFormData } from '@/core';
import { WithRetry } from '../token';

export const createChatService = (api: ApiClient, withRetry: WithRetry) => {

    const createMessage = async (token: string, data: CreateMessageFormData): Promise<ChatResponse> => {
        const endpoint: string = '/ai/chat';
        return withRetry(token, (token) => api.post(endpoint, data, { token: token }));
    }

    return {
        createMessage,
    }

}

export type ChatService = ReturnType<typeof createChatService>;