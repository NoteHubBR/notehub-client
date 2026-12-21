import { z } from 'zod';

export const redeemFormSchema = z.object({
    code: z
        .string()
        .trim()
        .toUpperCase()
        .min(1, 'Não pode ser vazio.')
        .max(64, 'Máximo de 64 letras.'),
})

export type RedeemFormData = z.infer<typeof redeemFormSchema>;