import { ButttonStyled } from "../../../../styles/GlobalStyles"
import { CartProductSummary, CartContentSummary, CartSummaryContact, CartSummaryInfo, CartSummaryTitle, FormikFieldStyles } from "./CartSummaryStyles"
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { checkoutSchema } from "../../../../utils/validationSchema"
import { useSelector } from "react-redux"
import emailjs from '@emailjs/browser';
import { useDispatch } from "react-redux"

const CartSummary = () => {
    const cartItems = useSelector((state) => state.cart.cartItems) || [];

    const total = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    return (
        <CartProductSummary>
            <CartSummaryTitle>
                <h2>RESUMEN</h2>
            </CartSummaryTitle>
            <CartContentSummary>
                <CartSummaryInfo>
                    <span>Tu monto: ${total.toFixed(2)} </span>
                </CartSummaryInfo>
            <CartSummaryContact>
                <h3>INFORMACION DE CONTACTO</h3>
                <Formik
                    initialValues={{ nombre: '', telefono: '', domicilio: '', email : '' }}
                    validationSchema={checkoutSchema}
                    onSubmit={async (values, { resetForm }) => {
                        try {

                            const ordersList = cartItems.map(item => 
                                `${item.title || item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`
                                ).join('<br><br>');
                                
                            const templateParams = {
                                orders: ordersList,
                                email_cliente: values.email,
                                monto_total: total.toFixed(2),
                                nombre_cliente: values.nombre,
                                telefono_cliente: values.telefono,
                                domicilio_cliente: values.domicilio
                            };

                            await emailjs.send(
                                'service_2rtxfrn', 
                                'template_c9h6h5q', 
                                templateParams, 
                                { publicKey: 'LhRHMjJ7FIeMNAo34' }
                            );

                            alert('¡Pedido enviado con éxito! Te contactaremos pronto.');
                            
                            resetForm();
                            
                        } catch (error) {
                            console.error('Error al enviar el pedido:', error);
                            alert('Hubo un error al procesar tu pedido. Intentá nuevamente.');
                        }
                    }}
                >
                    {() => (
                        <Form>
                            <FormikFieldStyles>
                                <Field name="email" placeholder="Email" type="email" />
                                <ErrorMessage name="email" component="message" />
                            </FormikFieldStyles>
                            <FormikFieldStyles>
                                <Field name="nombre" placeholder="Nombre Completo" type="text" />
                                <ErrorMessage name="nombre" component="message" />
                            </FormikFieldStyles>
                            <FormikFieldStyles>
                                <Field name="telefono" placeholder="Teléfono" type="tel" />
                                <ErrorMessage name="telefono" component="message" />
                            </FormikFieldStyles>
                            <FormikFieldStyles>
                                <Field name="domicilio" placeholder="Domicilio" type="text" />
                                <ErrorMessage name="domicilio" component="message" />
                            </FormikFieldStyles>
                            <ButttonStyled type="submit">
                                COMPRAR AHORA
                            </ButttonStyled>
                        </Form>
                    )}
                </Formik>
            </CartSummaryContact>
            </CartContentSummary>
        </CartProductSummary>
    )
}

export default CartSummary