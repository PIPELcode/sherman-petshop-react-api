import styled from "styled-components";
import { ButttonStyled } from "../../styles/GlobalStyles";
import { IoIosMenu } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";

export const NavbarStyled = styled.header `
    height: 4.5rem;
    background-color: var(--ocean-blue);
    display: flex;
    position: absolute;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1rem;
    width: 100%;
    @media (max-width: 320px) {
        height: 3rem;
    }
`

export const ImgContainer = styled.div `
    display:flex;
    justify-content: flex-start;
    img {
        height: 4.5rem;
        @media (max-width: 320px) {
            height: 3rem;
        }
    }
`

export const NavbarFunctionsContainer = styled.div`
    display: flex;
    gap: 1rem;
`
export const LinksAndFormsContainer = styled.div `
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding-left: 2rem;
    @media (max-width: 1150px) {
        display:none;

        &.open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 4.5rem;
            left: 0;
            width: 100%;
            background: #25A5DB;
            padding: 1rem;
        }
    }
    @media (max-width: 720px) {
        display:none;
    }

    @media (max-width: 320px) {
        display:none;

        &.open {
            top: 3rem;
        }
    }
`

export const LinksContainer = styled.div `
    display: flex;
    justify-content: center;
    align-items: center;
`

export const UlStyled = styled.ul ` 
    font-family:var(--font-text);
    gap: 1.5rem;
    font-size: 20px;
    display:flex;
    font-weight: bold;
    a {
        color:var(--dark-amethyst); 
    }

    @media (max-width: 1150px) {
        flex-direction: column;
        align-items: center;
    }
`

export const LinkForms = styled.div `
    gap: 0.8rem;
    display: flex;
    justify-content: center;
    align-items: center;
`

export const IndividualBtnStyled = styled(ButttonStyled)`
    display: flex;
    font-size: 15px;
    gap: 1rem;
    border: none;
    justify-content: center;
    span {
        color: var(--dark-amethyst);
        font-weight: bold;
        text-decoration: none;
    }
`

export const MenuContainer = styled.div `
    display: none;
    font-size: 3rem;
    @media (max-width: 1150px) {
        color: var(--darl-amethyst);
        display:flex;
        align-items: center;
        justify-content: center;
        padding: 0.5rem;
    }
    @media (max-width: 320px) {
            font-size: 2rem;
        }
`

export const MenuBtnToggle = styled(IoIosMenu)`
    transition: 200ms;
    &:hover {
        color: var(--orange);
        transform: scale(1.2);
    }
`

export const CartContainer = styled.div `
    color: var(--darl-amethyst);
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    padding: 0.5rem 2rem 0.5rem 0.5rem;
    font-size: 2.2rem;
    @media (max-width: 320px) {
            font-size: 1.5rem;
            padding: 0;
        }
`

export const CartBtnToggle = styled(FaCartShopping) `
    transition: 200ms;
    &:hover {
        color: var(--orange);
        transform: scale(1.2);
    }
`

export const CartItemCount = styled.span `
    position: absolute;
    top: 5px;
    right: 5px;
    background-color: gray;
    color: var(--white);
    border-radius: 50%;
    padding: 0.2rem 0.5rem;
    font-size: 0.8rem;
    font-weight: bold;

    @media (max-width: 320px) {
        right: 25px;
        font-size: 0.6rem;
    }
`


