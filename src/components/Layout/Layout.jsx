import { LayoutContainerDiv, LayoutContainerMain } from "./LayoutStyles"
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {

    return (
        <LayoutContainerDiv>
                <Navbar/>
                    <LayoutContainerMain>
                        <Outlet />
                    </LayoutContainerMain>
                <Footer />
            </LayoutContainerDiv>
        )
}

export default Layout


