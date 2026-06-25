import React from 'react'
import { MoreAboutUsContainer, MoreAboutUsSection, MoreAboutUsTextCards, MoreAboutUsTitle } from './MoreAboutUsStyles'

const MoreAboutUs = () => {
    return (
        <MoreAboutUsSection>
            <MoreAboutUsTitle>
                <h1>MAS SOBRE NOSOTROS</h1>
            </MoreAboutUsTitle>
            <MoreAboutUsContainer>
                <MoreAboutUsTextCards>
                    <h3>¿QUIÉNES SOMOS?</h3>
                    <p> Somos un equipo de amantes de los animales dedicados a mejorar la calidad de vida de tus compañeros de cuatro patas. En Sherman, no solo vendemos productos; ofrecemos soluciones integrales respaldadas por conocimiento profesional. Nos define la cercanía con nuestra comunidad de Córdoba y el compromiso innegociable de brindar solo aquello que nosotros mismos daríamos a nuestras propias mascotas.</p>
                </MoreAboutUsTextCards>
                <MoreAboutUsTextCards>
                    <h3> NUESTRA HISTORIA </h3>
                    <p>Sherman nació de un sueño simple pero ambicioso: crear un espacio donde el bienestar animal sea la prioridad absoluta. Lo que comenzó como una pequeña iniciativa local creció gracias a la confianza de familias que buscan nutrición de alta gama y accesorios duraderos. Cada paso de nuestra historia ha sido guiado por la misma misión: garantizar que cada compañero de vida tenga acceso a lo mejor, desde su primer día en casa.</p>
                </MoreAboutUsTextCards>
                <MoreAboutUsTextCards>
                    <h3> CURIOSIDADES DE SHERMAN </h3>
                    <p>¡En Sherman el ambiente se contagia! Tenemos el récord de 'lenguas afuera y colas inquietas' de la zona. Es muy común ver a nuestras mascotas clientes entrar saltando de alegría porque ya saben que aquí no solo hay bolsas de alimento, sino un equipo que conoce sus nombres y sus juguetes favoritos. Somos ese punto de encuentro donde los ladridos de emoción son nuestra mejor música y los premios de cortesía nunca faltan para celebrar cada visita.</p>
                </MoreAboutUsTextCards>
            </MoreAboutUsContainer>
        </MoreAboutUsSection>
    )
}

export default MoreAboutUs