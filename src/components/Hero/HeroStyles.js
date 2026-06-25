import styled from "styled-components";
import bgImage from "../../assets/background/background-repeat.png"

export const HeroContainer = styled.section `
    display:flex;
    justify-content: center;
    align-items:center;
    margin: 0;
    gap: 3rem;
    background-color: var(--white);
    background-image: url(${bgImage});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    width: 100%;
    min-height:95vh;
    
    @media (max-width: 1200px) {
        min-height: 100vh;
    }
`

export const HeroTitles = styled.div `
    display: flex;
    justify-content:center;
    align-items: center;
    flex-direction: column;
    padding: 0;
`

export const HeroH1 = styled.h1`
    font-family: var(--font-groovezilla);
    font-size: 10rem;
    color: var(--orange); 
    -webkit-text-stroke: 2px var(--dark-amethyst); 
    text-shadow: 3px 3px 0px var(--dark-amethyst);
    margin: 0;
    line-height: 1;
    @media (max-width: 920px) {
        font-size: 8rem;
    }
    @media (max-width: 720px) {
        font-size: 6rem;
    }
    @media (max-width: 520px) {
        font-size: 4rem
    }
    @media (max-width: 320px) {
        font-size: 3.5rem
    }
`

export const HeroH2 = styled.h2`
    font-size: 6rem;
    letter-spacing: 5px;
    margin: 0;
    font-family:var(--font-groovezilla);
    color:var(--orange);
    -webkit-text-stroke: 2px var(--dark-amethyst); 
    text-shadow: 3px 3px 0px var(--dark-amethyst);
    font-weight: bold;
    @media (max-width: 920px) {
        font-size: 5rem;
    }
    @media (max-width: 720px) {
        font-size: 4rem;
    }
    @media (max-width: 520px) {
        font-size: 3.5rem;
    }
    @media (max-width: 320px) {
        font-size: 2.5rem
    }

`