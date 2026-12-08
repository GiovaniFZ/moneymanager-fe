import { z } from 'zod';

export const registerSchema = z
  .object({
    name: z.string().min(1, { message: 'Nome não pode ser vazio' }),
    email: z.email({ message: 'Email deve ser válido' }),
    password: z.string().min(1, { message: 'Senha não pode ser vazia' }),
    passwordConfirm: z
      .string()
      .min(1, { message: 'Confirmação de senha não pode ser vazia' }),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'Senhas não são iguais',
    path: ['passwordConfirm'],
  });

export type Register = z.infer<typeof registerSchema>;
