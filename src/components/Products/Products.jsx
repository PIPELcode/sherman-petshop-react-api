import { BtnMoreProducts, ProductsContainer, ProductTitle } from './ProductsStyles'
import { ProductContainerCards } from './ProductsStyles'
import ProductCard from './ProductCard'
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { loadProducts } from "../../redux/products/productsSlice";
import { Link } from 'react-router-dom';



const Products = () => {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.products.products);

    useEffect(() => {
        dispatch(loadProducts()); 
    }, [dispatch]);

    const bestSellers = [...products].sort(() => Math.random() - 0.5).slice(0, 3);

    return (
        <ProductsContainer>
            <ProductTitle>MAS VENDIDOS</ProductTitle>
            <ProductContainerCards>
                {
                bestSellers.map((item) => (
                    <ProductCard 
                        key={item.id}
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