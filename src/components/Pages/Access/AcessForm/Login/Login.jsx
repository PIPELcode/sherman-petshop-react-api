import { ErrorMessage, Field, Form, Formik } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
//estilos del login
import { LoginContainerForm, LoginErrorMessage, LoginForm, LoginFormInput, LoginFormTitle } from "./LoginStyles"
//estilos globales
import { ButttonStyled } from "../../../../../styles/GlobalStyles"
//userSlice
import { loginDB } from "../../../../../redux/user/userSlice"
//validationSchema
import { loginSchema } from "../../../../../utils/validationSchema"





const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {isLoggedIn, error} = useSelector((state) => state.user);
    
    useEffect(() => {
        if (isLoggedIn) {
            navigate("/");
        }
    }, [isLoggedIn, navigate]);

    return (
        <LoginContainerForm>
            <LoginFormTitle>
                <h1>INICIAR SESIÓN</h1>
            </LoginFormTitle>
            <LoginForm>
                <Formik
                initialValues={{email: '', password: '' }}
                validationSchema={loginSchema}
                onSubmit={(values) => {
                    dispatch(loginDB(values));
                }}
                >   
                {() => (
                    <Form>
                        <LoginFormInput>
                            <Field name="email" placeholder="Correo electrónico" type="email" />
                            <ErrorMessage name="email" component="errorMessage" />
                        </LoginFormInput>
                        <LoginFormInput>
                            <Field name="password" placeholder="Contraseña" type="password" />
                            <ErrorMessage name="password" component="errorMessage" />
                        </LoginFormInput>
                        <ButttonStyled type="submit">Iniciar sesión</ButttonStyled>
                        {error && <LoginErrorMessage>{error}</LoginErrorMessage>}
                    </Form>
                )} 
                </Formik>
            </LoginForm>
        </LoginContainerForm>
    )
}

export default Login