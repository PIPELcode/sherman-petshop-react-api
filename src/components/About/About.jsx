import { AboutContainer, AboutContentDiv, AboutH1, AboutImgDiv, AboutMoreBtn, AboutP, AboutTextContainer } from "./AboutStyles";
import ImgDog from "../../assets/img/img-littledog.png";
import { Link } from "react-router-dom";

const About = () => {
    return (
        <AboutContainer>
            <AboutContentDiv>
                <AboutImgDiv>
                    <img src={ImgDog} alt="little-dog" />
                </AboutImgDiv>
                <AboutTextContainer>
                    <AboutH1> SOBRE NOSOTROS</AboutH1>
                    <AboutP>"Sherman nació para cuidar a las mascotas. Brindamos atención profesional y cercana. Nuestros productos garantizan calidad, nutrición y bienestar para cada compañero de vida."</AboutP>
                    <AboutMoreBtn>
                        <Link to="/more-about-us">
                            <span>Conoce más sobre nosotros</span>
                        </Link>
                    </AboutMoreBtn>
                </AboutTextContainer>
            </AboutContentDiv>
        </AboutContainer>
    );
};

export default About;