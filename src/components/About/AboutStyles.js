import styled from "styled-components";
import { ButttonStyled } from "../../styles/GlobalStyles";

export const AboutContainer = styled.section`
    display: flex;
    justify-content: space-around;
    background-color: var(--ocean-blue);
    width: 100%;
    min-height: 85vh;
    padding: 2rem 2rem;
    @media (max-width: 1200px) {
        flex-direction: column;
        min-height: 75vh;
    }
    @media (max-width: 720px) {
        flex-direction: column;
    }
`;

export const AboutContentDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 5rem;
    justify-content: center;
    @media (max-width: 1200px) {
        gap: 0.5rem;
    }
    @media (max-width: 720px) {
        flex-direction: column;
        gap: 2rem;
    }
`;

export const AboutImgDiv = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;

    img {
        height: 35rem; 
        width: auto;
        border-radius: 20rem;
        object-fit: cover;
        margin-left: 5rem
        
    }
    @media (max-width: 1200px) {
            img {
                height: 25rem;
                margin: 0 1.5rem;
            }
        }
    @media (max-width: 720px) {
            img {
                height: 18rem;
                margin: 0 2rem;
            }
        }
`;

export const AboutTextContainer = styled.div`
    display: flex;
    flex-direction: column;
    padding: 0 2rem;
    @media (max-width: 1000px) {
            padding: 0 0.5rem;
        }

`

export const AboutH1 = styled.h1`
    font-family: var(--font-groovezilla);
    font-size: 6rem;
    color: var(--orange); 
    -webkit-text-stroke: 2px var(--dark-amethyst); 
    text-shadow: 3px 3px 0px var(--ocena-blue);
    margin-bottom: 0.5rem;
    line-height: 1;
    letter-spacing: 2px;
    @media (max-width: 1200px) {
        font-size: 5rem;
    }
    @media (max-width: 820px) {        font-size: 1.5rem;
        font-size: 4rem;
    }

    @media (max-width: 720px) {
        font-size: 3rem;
        text-align: center;
    }
`

export const AboutP = styled.p`
    font-family: var(--font-text);
    font-size: 2rem;
    color: var(--dark-amethyst);
    margin-bottom: 2rem;
    line-height: 1;
    @media (max-width: 1200px) {
        font-size: 2rem;
    }
    @media (max-width: 820px) {        font-size: 1.5rem;
        font-size: 1.5rem;
    }

    @media (max-width: 720px) {
        font-size: 1.2rem;
        padding: 0 1rem;
    }
`

export const AboutMoreBtn = styled(ButttonStyled) `
    padding: 0.5rem 1.5rem;
    width: fit-content;
    min-width: auto;
    margin-bottom: 0.5rem;
    display: flex;
    font-size: 1.5rem;
    gap: 1rem;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--dark-amethyst);
    a {
        color: var(--dark-amethyst);
        font-weight: bold;
        text-decoration: none;
    }
    @media (max-width: 820px) {        font-size: 1.5rem;
        padding: 1rem 1rem;
        font-size: 1rem;
        margin: 0 auto;
    }
`