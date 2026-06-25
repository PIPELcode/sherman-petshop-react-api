import { styled } from "styled-components";
import { ButttonStyled } from "../../../../styles/GlobalStyles";

export const CartProductSummary = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    background-color: var(--ocean-blue);
    margin: 0 1rem 2.5rem 1rem;
    padding: 1.5rem 1rem;
    border-radius: 15px;
    border: 2px solid var(--dark-amethyst);
    width: 100%;
    max-width: 400px;
    min-height: 32rem;

    @media (max-width: 320px) {
        width: 100%;
        margin: 0 0.5rem 2rem 0.5rem;
        padding: 1rem 1rem;
    }
`

export const CartSummaryTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    h2 {
        font-size: 2rem;
        font-family: var(--font-tittle);
    }
    @media (max-width: 720px) {
        h2 {
            font-size: 1.5rem;
        }
    }
`

export const CartContentSummary = styled.div`
    display:flex; 
    flex-direction: column;
    align-items: center;
    justify-content: center;
`

export const CartSummaryInfo = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    text-align: left;
    margin-bottom: 1.5rem;
    max-width: 220px;
    border-radius: 8px;
    
    span {
        font-size: 1.2rem;
        font-family: var(--font-tittle);
        color: var(--dark-amethyst)
    }
`

export const CartSummaryContact = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    background-color: var(--white);
    padding: 2rem 1rem;
    border-radius: 8px;

    h3{
        font-size: 1.2rem;
        font-family: var(--font-title);
        margin: 1rem 0 2rem 0;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    @media (max-width: 720px) {
        h3 {
            font-size: 1rem;
            text-align: center;
        }
    }
`

export const FormikFieldStyles = styled.div`
    background-color: var(--orange);
    border-radius: 8px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    min-width: 200px;
    width: auto;

    input {
        background: transparent;
        border: none;
        outline: none;
        min-width: 280px;
        width: 100%;
        font-family: var(--font-text);
        font-size: 1rem;
        
        &::placeholder {
            font-family: var(--font-text);
            background: transparent;
            font-weight: bold;
            font-size: 15px;
            color: #000;
        }
    }

    message {
        text-align:center;
        color: yellow; 
        font-size: 15px;
        margin-top: 5px;
        font-weight: bold;
    }

    @media (max-width: 720px) {
        min-width: 100px;
        input {
            min-width: 150px;
        }
    }

`