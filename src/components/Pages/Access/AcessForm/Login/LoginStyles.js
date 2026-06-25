import styled from "styled-components";


export const LoginContainerForm = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    background-color: var(--ocean-blue);
    width: 100%;
    max-width: 450px;
    padding: 2rem 1rem;
    margin: 0 2rem;
    border-radius: 15px;
    margin-bottom: 2rem;

    @media (max-width: 500px) {
        max-width: 85%;
    }
`

export const LoginFormTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    margin: 1.5rem 0.5rem 1.5rem 0.5rem;

    h1 {
        font-family: var(--font-tittle);
        font-size: 2rem;
        color: var(--dark-amethyst);
    }

    @media (max-width: 500px) {
        h1 {
            font-size: 1.5rem;
        }
    }
`

export const LoginForm = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    max-width: 500px;

    form {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }
`

export const LoginFormInput = styled.div`
    background-color: var(--white);
    border-radius: 8px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    max-width: 400px;
    width: 100%;

    input {
        background: transparent;
        border: none;
        outline: none;
        min-width: 350px;
        width: 100%;
        font-family: var(--font-text);
        font-size: 1rem;
        
        &::placeholder {
            font-family: var(--font-text);
            font-weight: bold;
            font-size: 15px;
            color: #000;
        }
    }

    errorMessage {
        color: red; 
        font-size: 1rem;
        margin-top: 4px;
        font-weight: bold;
    }

    @media (max-width: 500px) {
        max-width: 250px;

        input {
            min-width: 200px;
        }
    }
`

export const LoginErrorMessage = styled.div`
    color: #B22222;
    font-size: 1rem;
    margin-top: 4px;
    font-weight: bold;
    text-align: center;
    display: flex;
    justify-content: center;
    align-content: center;
`