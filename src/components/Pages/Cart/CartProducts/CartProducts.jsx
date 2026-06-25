import { useDispatch, useSelector } from "react-redux"

import { AnyItemInCart, CartContentProducts, CartContentProductsCards, CartContentProductsTitle, CartContentTop, ItemBtnDown, ItemBtnUp, ItemsBtnContainer, ItemsCards, ItemsCardsImg, ItemsCardsInfo, TrashContainer, TrashIcon } from "./CartProductsStyles"

import { quantityDown} from "../../../../redux/cart/cartSlice";
import { quantityUp } from "../../../../redux/cart/cartSlice";
import { clearCart } from "../../../../redux/cart/cartSlice";

const CartProducts = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();

    return (
        <CartContentProducts>
            <CartContentTop>
                <CartContentProductsTitle>
                    <h2>PRODUCTOS</h2>
                </CartContentProductsTitle>
                <TrashContainer>
                    <TrashIcon  onClick={() => {
                        if (cartItems.length === 0) {
                            alert("El carrito ya está vacío.");
                            return;
                        }
                        const confirmDelete = window.confirm("¿Querés vaciar el carrito?");
                        if (confirmDelete) {
                            dispatch(clearCart());
                        }
                    }} />
                </TrashContainer>
            </CartContentTop>
            <CartContentProductsCards>
                {cartItems.length === 0 ? (
                    <AnyItemInCart>
                        <h3>Aún no tienes productos en el carrito 😢</h3>
                        <span>¡No te quedes sin tus productos!</span>
                    </AnyItemInCart>
                ) : (
                    cartItems.map((item) => (
                        <ItemsCards key={item.id}>
                            <ItemsCardsImg>
                                <img src={item.productImg} alt={item.name} />
                            </ItemsCardsImg>
                        <ItemsCardsInfo>
                            <h3>{item.name}</h3>
                            <span>${item.price.toFixed(2)}</span>
                        </ItemsCardsInfo>
                        <ItemsBtnContainer>
                            <ItemBtnUp onClick={() => dispatch(quantityUp(item))}> + </ItemBtnUp>
                            <span>{item.quantity}</span>
                            <ItemBtnDown
                            onClick={() => {
                                if (item.quantity === 1) {
                                    const confirmDelete = window.confirm(
                                    `¿Querés eliminar ${item.name} del carrito?`
                                    );
                                if (confirmDelete) {
                                    dispatch(quantityDown(item));
                                }
                                } else {
                                    dispatch(quantityDown(item));
                                }
                            }}
                            > - </ItemBtnDown>
                        </ItemsBtnContainer>
                    </ItemsCards>
                    ))
                )}
            </CartContentProductsCards>
        </CartContentProducts>
    )
}

export default CartProducts