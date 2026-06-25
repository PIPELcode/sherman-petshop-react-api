import styled from "styled-components";
import { ButttonStyled } from "../../../styles/GlobalStyles";
import { BgImg } from "../../../styles/GlobalStyles";



export const ContactSection = styled.section`
    display: flex;
    justify-content: center;
    width: 100%;
    min-height: 82vh;
    background-color: var(--white);
    background-color: var(--white);
    background-image: url(${BgImg.BGIMG});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`

export const ContactContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5rem;

    @media (max-width: 1200px) {
        flex-direction: column;
        gap: 2rem;
        margin: 1.5rem 0;
    }
`

export const ContactInfo = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    max-width: 500px;
    margin: 0 auto;

    & > :last-child {
        grid-column: 1 / span 2;
        min-height: 300px;
        padding: 1rem;
    }

    @media (max-width: 1600px) {
        max-width: 400px;
    }

    @media (max-width: 720px) {
        grid-template-columns: 1fr;
        max-width: 245px;

        & > :last-child {
            grid-column: 1;
            min-height: 200px;
        }
    }
`

export const ContactInfoCard = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 0.5rem;
    background-color: var(--ocean-blue);
    margin: 0 2rem;
    padding: 1rem;
    border-radius: 1rem;
    font-size: 4rem;
    width: 100%;
    min-height: 180px;
    min-width: 180px;
    overflow: hidden;

    span {
        font-family: var(--font-text);
        color: var(--white);
        font-size: 1rem;
    }

    iframe {
        width: 100%;
        height: 100%;
        border: none;
        border-radius: 1rem;
    }

    @media (max-width: 1600px) {
        margin: 0;
        font-size: 3rem;
        min-width: 175px;
        min-height: 175px;
        flex-wrap: wrap;

        span{
            font-size: 0.8rem;
        }
    }

    @media (max-width: 720px) {
        font-size: 2rem;
        min-width: 150px;
        min-height: 150px;

        span{
            font-size: 0.7rem;
        }
    }
`

export const ContactForm = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: var(--ocean-blue);
    padding: 1rem;
    border-radius: 1rem;
    width: 100%;
    min-width: 400px;

    form {
        display: flex;
        flex-direction: column;
        width: 100%;
        align-items: center;
    }

    @media (max-width: 720px) {
        min-width: 100px;
        padding: 1rem;
    }

`

export const ContactFormTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;

    h2 {
        font-family: var(--font-tittle);
        font-size: 3rem;
        color: var(--dark-amethyst);
        text-align: center;
    }

    @media (max-width: 1600px) {
        h2 {
            font-size: 2.5rem;
        }
    }

    @media (max-width: 720px) {
        h2 {
            font-size: 1.5rem;
        }
    }
`

export const ContactInput = styled.div`
    background-color: var(--white);
    border-radius: 8px;
    padding: 0.5rem;
    display: flex;
    flex-direction: column;
    min-width: 350px;
    margin-bottom: 1rem;

    input {
        background: transparent;
        border: none;
        outline: none;
        min-width: 280px;
        width: 100%;
        font-family: var(--font-text);
        padding: 0.5rem;
        font-size: 1rem;
        &::placeholder {
            font-family: var(--font-text);
            font-size: 1rem;
            color: var(--dark-amethyst);
        }
        @media (max-width: 720px) {
            min-width: 200px; 
        }
    }

    errorMessage {
        text-align:center;
        color: #B22222; 
        font-size: 15px;
        margin-top: 5px;
        font-weight: bold;
    }
    
    textarea {
        background: transparent;
        border: none;
        outline: none;
        min-width: 280px;
        width: 100%;
        min-height: 150px;
        font-family: var(--font-text);
        padding: 0.5rem;
        font-size: 1rem;
        resize: none;

        &::placeholder {
            font-family: var(--font-text);
            font-size: 1rem;
            color: var(--dark-amethyst);
        }

        @media (max-width: 720px) {
            min-width: 200px; 
            min-height: 100px;
        }
    }

    @media (max-width: 720px) {
        min-width: 250px;
    }
`

export const ContactFormButton = styled(ButttonStyled)`
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: center;
    margin-bottom: 1rem;
    padding: 0.75rem 1.5rem;
    max-width: 500px;
    padding: 0.5rem 1rem;
    font-family: var(--font-text);
    font-size: 1rem;
    font-weight: bold;
`

