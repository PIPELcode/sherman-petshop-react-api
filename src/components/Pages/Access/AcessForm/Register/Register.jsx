import { Field, Form, Formik } from "formik"
import { useDispatch } from "react-redux"
import { ErrorMessage } from "formik"

import { RegisterContainerForm, RegisterForm, RegisterFormInput, RegisterFormTitle } from "./RegisterStyles"
import { ButttonStyled } from "../../../../../styles/GlobalStyles"
import { register } from "../../../../../redux/user/userSlice"
import { registerSchema } from "../../../../../utils/validationSchema"


const Register = () => {

    const dispatch = useDispatch();

    return (
        <RegisterContainerForm>
            <RegisterFormTitle>
                <h1>REGISTRARSE</h1>
            </RegisterFormTitle>
            <RegisterForm>
                <Formik 
                initialValues={{ name: '', email: '', password: '' }}
                validationSchema={registerSchema}
                onSubmit={(values) => { 
                        dispatch(register(values));
                        alert("Usuario registrado correctamente, procede a iniciar sesión");
                    }}
                >
                {() => (
                    <Form>
                        <RegisterFormInput>
                            <Field name="name" placeholder="Nombre completo" type="text" />
                            <ErrorMessage name="name" component="errorMessage" />
                        </RegisterFormInput>
                        <RegisterFormInput>
                            <Field name="email" placeholder="Correo electrónico" type="email" />
                            <ErrorMessage name="email" component="errorMessage" />
                        </RegisterFormInput>
                        <RegisterFormInput>
                            <Field name="password" placeholder="Contraseña" type="password" />
                            <ErrorMessage name="password" component="errorMessage" />
                        </RegisterFormInput>
                        <ButttonStyled type="submit">Registrarse</ButttonStyled>
                    </Form>
                )}
                </Formik>
            </RegisterForm>
        </RegisterContainerForm>
    )
}

export default Register