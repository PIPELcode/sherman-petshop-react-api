import { useDispatch } from "react-redux";
import {  CatalogCardImage, CatalogCardItem, CatalogCardPrice, CatalogCardTitle, CatalogCardBtn } from "./CatalogCardStyles"
import { addItemToCart } from "../../../../redux/cart/cartSlice";

const CatalogCard = ({ id, productImg, name, price }) => {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addItemToCart({ id, productImg, name, price }));
        alert(`Se agregó ${name} al carrito`);
    }

    return (

        <CatalogCardItem>
            <CatalogCardImage>
                <img src={productImg} alt={name} />
            </CatalogCardImage>
            <CatalogCardTitle>{name}</CatalogCardTitle>
            <CatalogCardPrice>${price.toFixed(2)}</CatalogCardPrice>
            <CatalogCardBtn onClick={handleAddToCart}>Agregar al Carrito</CatalogCardBtn>
        </CatalogCardItem>
    )
}

export default CatalogCard