import styled from "styled-components";
import { BgImg } from "../../../styles/GlobalStyles";


export const CatalogContainerSection = styled.section`
    display: flex;
    flex-direction: column;
    width: 100%;
    min-height: 105vh;
    background-color: var(--white);
    background-color: var(--white);
    background-image: url(${BgImg.BGIMG});
    background-position: center;
    background-repeat: repeat;
    background-size: cover;
    
`

export const CatalogRouteTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 2.5rem 0 1rem 0;
    h1 {
        font-size: 5rem;
        font-family: var(--font-groovezilla);
        color: var(--orange);
        -webkit-text-stroke: 2px var(--dark-amethyst); 
        text-shadow: 3px 3px 0px var(--dark-amethyst);
    }
    @media (max-width: 720px) {
        h1 {
            font-size: 3rem;
        }
    }
`

export const CatalogContent = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 1rem;

    @media (max-width: 920px) {
        flex-direction: column;
        align-items: center;
    }

`

export const CatalogCardContainer = styled.div`
    background-color: var(--ocean-blue);
    border-radius: 0.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 70%;
    border: 2px solid var(--dark-amethyst);
    margin-bottom: 5rem;
    padding: 2rem 1rem 2rem 1rem;

    @media (max-width: 640px) {
        width: 90%;
    }
`


export const CatalogCardContent = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    width: 90%;
    max-height: 600px;
    overflow-y: auto;

    @media (max-width: 1200px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 720px) {
        grid-template-columns: 1fr; 
    }
`