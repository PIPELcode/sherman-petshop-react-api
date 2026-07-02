import { BtnMoreProducts, ProductsContainer, ProductTitle } from './ProductsStyles'
import { ProductContainerCards } from './ProductsStyles'
import ProductCard from './ProductCard'
import { Link } from 'react-router-dom';

import { useProducts } from "../../redux/products/productsSlice.js";

const Products = () => {
    const { products, loading } = useProducts();

    const bestSellers = [...products].sort(() => Math.random() - 0.5).slice(0, 3);

    return (
        <ProductsContainer>
            <ProductTitle>MAS VENDIDOS</ProductTitle>
            <ProductContainerCards>
                {
                bestSellers.map((item, index) => (
                    <ProductCard 
                        key={item.id || item._id || index}
                        {...item}
                    />
                ))
                }
            </ProductContainerCards>
            <Link to="/catalog">
                <BtnMoreProducts>
                    Ver Cátalogo Completo
                </BtnMoreProducts>
            </Link>
        </ProductsContainer>
    )
}

export default Products