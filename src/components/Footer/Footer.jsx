import React from 'react'
import { FooterContainer, FooterLinks, FooterSocialMediaLink } from './FooterStyles'
import instagramIcon from "../../assets/social-media/instagram-logo.png";
import facebookIcon from "../../assets/social-media/facebook-logo.png";
import youtubeIcon from "../../assets/social-media/youtube-logo.png"


const Footer = () => {
    return (
        <FooterContainer>
                <FooterLinks>
                    <a href="">Preguntas frecuentes</a>
                    <a href="">Consejos para mascotas</a>
                </FooterLinks>

                <FooterSocialMediaLink>
                    <a href="#"><img src={instagramIcon} alt="instgram-icon" /></a>
                    <a href="#"><img src={youtubeIcon} alt="instgram-icon" /></a>
                    <a href="#"><img src={facebookIcon} alt="instgram-icon" /></a>
                </FooterSocialMediaLink>
            
        </FooterContainer>
    )
}

export default Footer