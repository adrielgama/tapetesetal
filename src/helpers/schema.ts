import { z } from 'zod'

const dimension = z
  .string()
  .refine(
    (value) =>
      /^\d+$/.test(value) && Number(value) > 0 && Number(value) <= 10000,
    { message: 'Informe de 1 a 10.000 cm, sem casas decimais.' }
  )
export const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, { message: 'Informe seu nome com pelo menos 3 letras.' })
    .max(100),
  email: z
    .string()
    .trim()
    .email({ message: 'Informe um e-mail válido.' })
    .max(200),
  phone: z.string().refine(
    (phone) => {
      const cleaned = phone.replace(/\D/g, '')
      return cleaned.length === 10 || cleaned.length === 11
    },
    { message: 'Informe um telefone válido com DDD.' }
  ),
  height: dimension,
  width: dimension,
  message: z.string().trim().max(500).optional(),
})
export type FormData = z.infer<typeof formSchema>
