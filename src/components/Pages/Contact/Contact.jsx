import { ContactSection, ContactContainer, ContactInfo, ContactInfoCard, ContactForm, ContactFormTitle, ContactInput, ContactFormButton } from './ContactStyles'
import { BsFillTelephoneFill } from "react-icons/bs";
import { IoMail } from "react-icons/io5";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaShop } from "react-icons/fa6";
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { contactSchema } from "../../../utils/validationSchema";


const Contact = () => {
    return (
        <ContactSection>
            <ContactContainer>
                <ContactInfo>
                    <ContactInfoCard>
                        <BsFillTelephoneFill />
                        <span>+351 234 5678</span>
                    </ContactInfoCard>
                    <ContactInfoCard>
                        <IoMail />
                        <span>info@shermanpetshop.com</span>
                    </ContactInfoCard>
                    <ContactInfoCard>
                        <IoLogoWhatsapp />
                        <span>+351 234 5678</span>
                    </ContactInfoCard>
                    <ContactInfoCard>
                        <FaShop />
                        <span>Blvr. Chacabuco 1300</span>
                    </ContactInfoCard>
                    <ContactInfoCard>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.368664147234!2d-64.188734!3d-31.431263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432a28172c3886b%3A0xc3b44b8b6932884a!2sPlaza%20Espa%C3%B1a!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" loading="lazy"/>
                    </ContactInfoCard>
                </ContactInfo>
                <ContactForm>
                    <ContactFormTitle>
                        <h2>Contactanos!</h2>
                    </ContactFormTitle>
                        <Formik 
                        initialValues={{ name: '', email: '', message: '' }} validationSchema={contactSchema} onSubmit={(values, { resetForm }) => {
                            alert(`¡Gracias ${values.name}! Tu mensaje ha sido enviado con éxito.`);
                            resetForm();
                        }}>
                            <Form>
                                <ContactInput>
                                    <Field name="name" placeholder="Nombre Completo" type="text"/>
                                    <ErrorMessage name="name" component="errorMessage" />
                                </ContactInput>
                                <ContactInput>
                                    <Field name="email" placeholder="Email" type="email" />
                                    <ErrorMessage name="email" component="errorMessage" />
                                </ContactInput>
                                <ContactInput>
                                    <Field name="message" placeholder="Mensaje" as="textarea" />
                                    <ErrorMessage name="message" component="errorMessage" />
                                </ContactInput>
                                <ContactFormButton type="submit">Enviar</ContactFormButton>
                            </Form>
                        </Formik>
                </ContactForm>
            </ContactContainer>
        </ContactSection>
    )
}

export default Contact

