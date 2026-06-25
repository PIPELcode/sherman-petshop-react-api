import { CartContainerSection, CartContent, CartRouteTitle} from './CartStyles'
import CartProducts from './CartProducts/CartProducts'
import CartSummary from './CartSummary/CartSummary'

const Cart = () => {
    return (
        <CartContainerSection>
            <CartRouteTitle>
                <h1>TU CARRITO</h1>
            </CartRouteTitle>
            <CartContent>
                <CartProducts/>
                <CartSummary/>
            </CartContent>
        </CartContainerSection>
    )
}

export default Cart