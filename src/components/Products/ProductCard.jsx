import { ProductsCards, ProductCardImg, ProductCardTitle, ProductCardPrice, ProductCardBtn } from './ProductCardsStyles';
import { useDispatch } from 'react-redux';
import { addItemToCart } from '../../redux/cart/cartSlice';

const ProductCard = ({ id, name, productImg, price }) => {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addItemToCart({ id, productImg, name, price }));
        alert(`Se agregó ${name} al carrito`);
    }
    return (
        <ProductsCards>
            <ProductCardImg>
                <img src={productImg} alt={name} />
            </ProductCardImg>
            <ProductCardTitle>{name}</ProductCardTitle>
            <ProductCardPrice>Precio: ${price}</ProductCardPrice>
            <ProductCardBtn onClick={handleAddToCart}>Añadir al carrito</ProductCardBtn>
        </ProductsCards>
    );
};

export default ProductCard;