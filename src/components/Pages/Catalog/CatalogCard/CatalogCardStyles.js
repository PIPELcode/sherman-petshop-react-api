import { styled } from "styled-components";
import { ButttonStyled } from "../../../../styles/GlobalStyles";

export const CatalogCardItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: column;
    background-color: var(--white);
    border: 2px solid var(--dark-amethyst);
    border-radius: 8px;
    padding: 2rem 1rem;
    min-height: 22rem;
    max-width: 20rem;
    margin: 0 auto;

    @media (max-width: 1200px) {
        min-height: 350px;
        max-width: 250px;
        padding: 1rem;
    }
`
export const CatalogCardImage = styled.div`
    display: flex;
    justify-content: center;
    width: 100%;
    margin-bottom: 1rem;
    img {
        height: 10rem;
        width: auto;
        object-fit: contain;
    }

`

export const CatalogCardTitle = styled.h2`
    font-family: var(--font-text);
    font-size: 1.4rem;
    color: var(--orange); 
    text-align: center;
    padding: 0 1.5rem;
    margin-bottom: 0.5rem;

    @media (max-width: 1200px) {
        font-size: 1.2rem;
    }
`

export const CatalogCardPrice = styled.p`
    font-family: var(--font-text);
    font-size: 1rem;
    color: var(--dark-amethyst);
    margin-bottom: 0.5rem;
`

export const CatalogCardBtn = styled(ButttonStyled)`
    padding: 0.5rem 1rem;
    width: fit-content;
    min-width: auto;
    margin-bottom: 0.5rem;
    display: flex;
    font-size: 1rem;
    justify-content: center;
    border: 2px solid var(--dark-amethyst);
`
