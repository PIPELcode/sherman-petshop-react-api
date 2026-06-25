import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import { CartBtnToggle, CartContainer, CartItemCount, ImgContainer, IndividualBtnStyled, LinkForms, LinksAndFormsContainer, LinksContainer, MenuBtnToggle, MenuContainer, NavbarFunctionsContainer, NavbarStyled, UlStyled } from './NavbarStyles'

import logo from "../../assets/logo/logo.png"

import { logout } from '../../redux/user/userSlice'



const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const cartItems = useSelector((state) => state.cart.cartItems);
    const { isLoggedIn } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const handleToggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <NavbarStyled>
            <ImgContainer>
                <img src={logo} alt="logo" /> 
            </ImgContainer>

            <NavbarFunctionsContainer>
                <LinksAndFormsContainer className={menuOpen ? "open" : ""}>
                    <LinksContainer>
                        <UlStyled onClick={() => setMenuOpen(false)}>
                            <Link to="/">
                                <li>INICIO</li>
                            </Link>
                            <Link to="contact">
                                <li>CONTACTO</li>
                            </Link>
                            <Link to="catalog">
                                <li>CATALOGO</li>
                            </Link>
                        </UlStyled>
                    </LinksContainer>
                    <LinkForms>
                        <IndividualBtnStyled>
                            {isLoggedIn ? (
                                <span onClick={() => {
                                    const confirmLogout = window.confirm("¿Querés cerrar sesión?");
                                    if (confirmLogout) {
                                        dispatch(logout());
                                        alert("¡Sesión cerrada exitosamente!");
                                    }
                                }}

                                >Logout</span>
                                
                            ) : (
                                <Link to="access" onClick={() => setMenuOpen(false)}>
                                    <span>Login / Sign Up</span>
                                </Link>
                            )}
                        </IndividualBtnStyled>
                    </LinkForms>
                </LinksAndFormsContainer>
                <MenuContainer>
                    <MenuBtnToggle onClick={handleToggleMenu}/>
                </MenuContainer>
                <CartContainer>
                    <Link to="/cart">
                        <CartBtnToggle/>
                        <CartItemCount>
                            {totalItems > 0 ? totalItems : "0"}
                        </CartItemCount>
                    </Link>
                </CartContainer>
            </NavbarFunctionsContainer>
        </NavbarStyled>
    )
}

export default Navbar