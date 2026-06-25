import styled from "styled-components";
import { BgImg } from "../../../styles/GlobalStyles";

export const MoreAboutUsSection = styled.section`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 100vh;
    background-color: var(--white);
    background-color: var(--white);
    background-image: url(${BgImg.BGIMG});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    flex-direction: column;
`

export const MoreAboutUsTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 2.5rem 0 1rem 0;
    h1 {
        font-size: 5rem;
        text-align: center;
        font-family: var(--font-groovezilla);
        color: var(--orange);
        -webkit-text-stroke: 2px var(--dark-amethyst); 
        text-shadow: 3px 3px 0px var(--dark-amethyst);
    }
    @media (max-width: 1400px) {
        h1 {
            font-size: 4rem;
        }
    }

    @media (max-width: 720px) {
        h1 {
            font-size: 2.5rem;
        }
    }
`


export const MoreAboutUsContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    gap: 2rem;
    width: 70%;
    margin-bottom: 5rem;

    @media (max-width: 1600px) {
        flex-direction: column;
    }

    @media (max-width: 720px) {
        margin-bottom: 2rem;
    }

`

export const MoreAboutUsTextCards = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding: 2.5rem 2rem;
    background-color: var(--ocean-blue);
    border: 2px solid var(--dark-amethyst);
    border-radius: 0.5rem;
    min-height: 550px;
    max-width: 400px;
    flex: 1;
    
    h3 {
        font-size: 2rem;
        font-family: var(--font-tittle);
        text-align: center;
        margin-bottom: 2rem;
        min-height: 3rem; 
        min-height: 4.5rem;
        display: flex;
        align-items: center;
    }

    p {
        font-size: 1.2rem;
        font-family: var(--font-text);
        margin-top: 1rem;
    }

    @media (max-width: 1600px) {
        min-height: 350px;
        h3 {
            font-size: 1.5rem;
            min-height: 3rem;
        }

        p {
            font-size: 1rem;
        }
    }

    @media (max-width: 720px) {
        min-height: 250px;
        min-width: 300px;
        h3 {
            font-size: 1.2rem;
            min-height: 2rem;
        }

        p {
            font-size: 1rem;
        }

    }
`

