import styled, { createGlobalStyle } from "styled-components";
import GroovezillaReg from "../assets/fonts/Groovezilla/DKS GroovezillaPersonalUse-XEx.ttf";
import bgImg from "../assets/background/background-repeat.png"

export const GlobalStyles = createGlobalStyle `

    @import url('https://fonts.googleapis.com/css2?family=Shrikhand&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

    @font-face {
        font-family: 'Groovezilla';
        src: url(${GroovezillaReg}) format('truetype');
        font-weight: normal;
        font-style: normal;
    }

    *{
    margin: 0;
    padding: 0;
    text-decoration: none;
    list-style-type: none;
    box-sizing: border-box;
    }

    :root {
    --ocean-blue: #2DBAF6;
    --white: #ffff;
    --dark-amethyst: #0F0038;
    --dark-amethyst-light: #342461;
    --orange: #FF6600;
    --font-groovezilla: 'Groovezilla', cursive;
    --font-tittle: 'Shrikhand', cursive;
    --font-text: 'Poppins', sans-serif;
    }

    html {
    overflow-x: hidden;
    overscroll-behavior-y: none;
    }

    body {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    }
`

export const ButttonStyled = styled.button `
    background-color: var(--orange);
    border-radius: 8px;
    padding: 0.5rem 1rem;
    min-width: 6.5rem;

`

export const BgImg = {
    BGIMG: bgImg,
}