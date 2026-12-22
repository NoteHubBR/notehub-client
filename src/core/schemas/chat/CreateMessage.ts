import { z } from 'zod';

export const chatMessageSchema = z.object({
    role: z.enum(['USER', 'ASSISTANT']),
    content: z
        .string()
        .trim()
        .min(1, 'A mensagem não pode estar vazia.')
        .max(2000, 'A mensagem deve ter no máximo 2000 caracteres.')
})

export const createMessageFormSchema = z.object({
    message: z
        .string()
        .trim()
        .min(1, 'A mensagem não pode estar vazia.')
        .max(2000, 'A mensagem deve ter no máximo 2000 caracteres.'),

    noteId: z
        .string()
        .uuid()
        .nullable()
        .default(null),

    history: z
        .array(chatMessageSchema)
        .max(10, 'O histórico deve ter no máximo 10 mensagens.')
        .default([])
})

export type CreateMessageFormData = z.infer<typeof createMessageFormSchema>;