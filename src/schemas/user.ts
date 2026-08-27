import { z } from "zod"

export const userSchema = z.object({
  nombre: z
    .string({
      required_error: "El nombre es obligatorio"
    })
    .min(1, {
      message: "El nombre es obligatorio"
    })
    .min(3, {
      message: "El nombre debe tener mínimo 3 caracteres"
    }),

  correo: z
    .string({
      required_error: "El correo es obligatorio"
    })
    .min(1, {
      message: "El correo es obligatorio"
    })
    .email({
      message: "Ingresa un correo válido"
    }),

  password: z
    .string({
      required_error: "La contraseña es obligatoria"
    })
    .min(1, {
      message: "La contraseña es obligatoria"
    })
    .min(6, {
      message: "La contraseña debe tener mínimo 6 caracteres"
    }),

  confirmarPassword: z
    .string({
      required_error: "Debes confirmar la contraseña"
    })
    .min(1, {
      message: "Debes confirmar la contraseña"
    })
})

export type userForm = z.infer<typeof userSchema>