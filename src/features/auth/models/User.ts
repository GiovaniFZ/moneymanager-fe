import { z } from 'zod'

export const userSchema = z.object({
    name: z.string().min(1, { message: 'Name cannot be empty!' }),
    password: z.string().min(1, { message: 'Password cannot be empty!' })
})

export type User = z.infer<typeof userSchema>;