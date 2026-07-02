import * as Yup from 'yup';

export const checkoutSchema = Yup.object().shape({
    email: Yup.string()
    .email("Email inválido")
    .matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Formato de email no válido"
    )
    .required("El email es obligatorio"),

    nombre: Yup.string()
    .min(3, "Nombre demasiado corto")
    .required("El nombre es obligatorio"),
    
    telefono: Yup.string()
    .matches(/^[0-9]+$/, "Solo se permiten números")
    .min(8, "Mínimo 8 dígitos")
    .required("El teléfono es obligatorio"),

    domicilio: Yup.string()
    .min(10, "Por favor, ingresa un domicilio válido")
    .required("El domicilio es obligatorio"),
});

export const contactSchema = Yup.object().shape({
    name: Yup.string()
    .min(3, "Nombre demasiado corto")
    .required("El nombre es obligatorio"),
    email: Yup.string()
    .email("Email inválido")
    .matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Formato de email no válido"
    )
    .required("El email es obligatorio"),
    message: Yup.string()
    .min(10, "Mensaje demasiado corto")
    .required("El mensaje es obligatorio"),
})

export const registerSchema = Yup.object().shape({
    name: Yup.string()
    .min(3, "Nombre demasiado corto")
    .required("El nombre es obligatorio"),
    email: Yup.string()
    .email("Email inválido")
    .matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Formato de email no válido"
    )
    .required("El email es obligatorio"),
    password: Yup.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .required("La contraseña es obligatoria"),
})

export const loginSchema = Yup.object().shape({
    email: Yup.string()
    .email("Email inválido")
    .matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Formato de email no válido"
    )
    .required("El email es obligatorio"),
    password: Yup.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .required("La contraseña es obligatoria"),
})