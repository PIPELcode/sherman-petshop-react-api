import styled from "styled-components";

export const CatalogFilterContainer = styled.div`
    background-color: var(--ocean-blue);
    border-radius: 0.5rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    width: 20%;
    min-height: 15rem;
    padding: 1rem;
    border: 2px solid var(--dark-amethyst);
    @media (max-width: 920px) {
        width: 65%;
    }
`
export const CatalogFilterTitle = styled.h2`
    font-size: 2rem;
    font-family: var(--font-tittle);
    color: var(--dark-amethyst);
    margin-bottom: 1rem;
`
export const CatalogFilterOptions = styled.button`
    text-align: left;
    border: none;
    background-color: transparent;
    font-size: 1rem;
    font-family: var(--font-text);
    color: var(--dark-amethyst);
    padding: 0.5rem 1rem;
    margin-bottom: 0.2rem;
    position: relative;
    transition: color 0.3s ease, font-size 0.3s ease;
    
    &::after {
        content: "";
        position: absolute;
        bottom: 5px;
        left: 1rem;
        width: 0;
        height: 2px;
        background-color: var(--orange);
        transition: width 0.3s ease; 
    }

    &:hover {
        color: var(--orange); 
        font-size: 1.3rem; 
        &::after {
            width: calc(100% - 2rem);
        }
    }
`
