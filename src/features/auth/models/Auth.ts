import { z } from 'zod'

export const authSchema = z.object({
    name: z.string().min(1, { message: 'Nome não pode ser vazio!' }),
    password: z.string().min(1, { message: 'Senha não pode ser vazia!' })
})

export interface AuthResponse {
    access_token: string;
}

export type Auth = z.infer<typeof authSchema>;