import { styled } from "styled-components";
import { ButttonStyled } from "../../../../styles/GlobalStyles";
import { FaTrashCan } from "react-icons/fa6";

export const CartContentProducts = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    background-color: var(--ocean-blue);
    margin: 0 1rem 2.5rem 1rem;
    padding: 1.5rem 1rem;
    border-radius: 15px;
    border: 2px solid var(--dark-amethyst);
    min-height: auto;

    @media (max-width: 320px) {
        width: 100%;
        margin: 0 0.5rem 2rem 0.5rem;
        padding: 1rem 1rem;
    }
`
export const CartContentTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin-bottom: 1rem;
    gap: 4rem;
`

export const CartContentProductsTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    h2 {
        font-size: 2rem;
        font-family: var(--font-tittle);
    }
    @media (max-width: 720px) {
        h2 {
            font-size: 1.5rem;
        }
    }
`

export const TrashContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
`

export const TrashIcon = styled(FaTrashCan)`
    color: var(--dark-amethyst);
    font-size: 1.8rem;

    @media (max-width: 720px) {
        font-size: 1.2rem;
    }
`

export const CartContentProductsCards = styled.div`
    display:flex; 
    flex-direction: column;
    align-items: center;
    justify-content: center;

`

export const ItemsCards = styled.div`
    background-color: var(--white);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    border: 1px solid var(--dark-amethyst);
    border-radius: 15px;
    margin: 0.5rem auto;
    padding: 0.5rem;
    gap: 1rem;

    @media (min-width: 600px) {
        flex-direction: row;
        max-width: 500px;
        justify-content: space-around;
        width: 95%;
    }
`;

export const ItemsCardsImg = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 1rem;
    img {
        height: 6rem;
    }
    @media (max-width: 1200px) {
        height: 4rem;
        margin: 18px 0 10px 0;
    }
`

export const ItemsCardsInfo = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-direction: column;
    width: 200px;
    h3 {
        font-size: 1.2rem;
        font-family: var(--font-tittle);
        margin-bottom: 10px;
    }
    span {
        font-size: 1rem;
        font-family: var(--font-text);
    }

    @media (max-width: 768px) {
        margin: 10px 0 10px 0;
        align-items: center;
        h3 {
            font-size: 1rem;
        }
    }
`

export const ItemsBtnContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin: 0.2rem 1rem;
    span {
        font-size: 1rem;
    }
`
export const ItemBtnUp = styled(ButttonStyled)`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    font-size: 1rem;
    min-width: 2.5rem;
    border: 2px solid var(--dark-amethyst);
    @media (max-width: 720px) {
        min-width: 1.5rem;
    }
`
export const ItemBtnDown = styled(ButttonStyled)`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    font-size: 1rem;
    min-width: 2.5rem;
    border: 2px solid var(--dark-amethyst);
    @media (max-width: 720px) {
        min-width: 1.5rem;
    }
` 

export const AnyItemInCart = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    margin: 0.5rem auto;
    padding: 0.5rem;

    h3 {
        font-size: 1.2rem;
        font-family: var(--font-tittle);
        margin-bottom: 10px;
        color: var(--dark-amethyst);
        text-align: center;
    }

    span {
        font-size: 1.2rem;
        font-family: var(--font-text);
        color: var(--dark-amethyst);
        text-align: center;
    }
`