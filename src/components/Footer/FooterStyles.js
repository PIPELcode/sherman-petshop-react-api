import styled from "styled-components";


export const FooterContainer = styled.footer`
    display: flex;
    min-height: 8vh;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    background-color: var(--ocean-blue);
    padding: 2rem 4rem;
    gap: 2rem;
    @media (max-width: 1200px) {
        flex-direction: column;
        justify-content: center;
        padding: 0rem 1rem;
        gap: 1.5rem;
    }
`

export const FooterLinks = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 3rem;
    font-family: var(--font-text);
    font-size: 1.2rem;

    a {
        white-space: nowrap;
        color: var(--dark-amethyst);
        font-weight: 500;
    }

    @media (max-width: 1200px) {
        padding: 2rem 1rem;
        flex-direction: column;
        justify-content: center;
        font-size: 1rem;
        width: 100%;
        gap: 2rem;
    }
`

export const FooterSocialMediaLink = styled.div`
    display: flex;
    gap: 1.5rem;
    align-items: center;
    img {
        height: 4rem;
        transition: transform 200ms ;
        &:hover {
            transform: scale(1.1);
        }
    }
        @media (max-width: 720px) {
            width: 100%;
            justify-content: center;
        }
`