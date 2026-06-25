import styled from "styled-components";
import bgImg from "../../assets/background/background-repeat.png"
import { ButttonStyled } from "../../styles/GlobalStyles";


export const ProductsContainer = styled.section `
    background-color: var(--white);
    background-image: url(${bgImg});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    width: 100%;
    min-height:100vh;
    display:flex;
    padding: 4rem 2rem;
    align-items: center;
    justify-content: center;
    flex-direction: column;
`
export const ProductTitle = styled.h1`
    font-family: var(--font-groovezilla);
    font-size: 6rem;
    color: var(--orange); 
    -webkit-text-stroke: 2px var(--dark-amethyst); 
    text-shadow: 3px 3px 0px var(--dark-amethyst);
    margin-bottom: 1rem;
    line-height: 1;
    padding: 2rem 1rem;
    letter-spacing: 2px;
    text-align: center;
    @media (max-width: 1600px) {
        font-size: 5rem;
    }
    @media (max-width: 720px) {
        font-size: 3rem;
    }
`
export const ProductContainerCards = styled.div `
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    @media (max-width: 1600px) {
        grid-template-columns: repeat(3, 1fr);
    }
    @media (max-width: 1100px) {
        grid-template-columns: 1fr;
    }
`

export const BtnMoreProducts = styled(ButttonStyled) `
    padding: 0.5rem 1.5rem;
    width: fit-content;
    min-width: auto;
    margin: 4rem 0 0.5rem 0;
    display: flex;
    font-size: 1.5rem;
    gap: 1rem;
    border: none;
    justify-content: center;
    border: 2px solid var(--dark-amethyst);
    font-weight: 500;

    a {
        color: var(--dark-amethyst);
        font-weight: bold;
        text-decoration: none;
    }
    @media (max-width: 720px) {
        padding: 0.5rem 1rem;
        font-size: 1rem;
        align-items:center;
        display:flex;
        justify-content: center;
    }
`