import styled from "styled-components";
import { BgImg } from "../../../styles/GlobalStyles";


export const AccessContainerSection = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 90vh;
    background-color: var(--white);
    background-color: var(--white);
    background-image: url(${BgImg.BGIMG});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`

export const AccessRouteTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 2.5rem 0 2.5rem 0;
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

export const AccessForms = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 1rem;

    @media (max-width: 920px) {
        flex-direction: column;
        align-items: center;
    }
`