import CatalogCard from "./CatalogCard/CatalogCard";
import CatalogFilter from "./CatalogFilter/CatalogFilter";
import { CatalogContainerSection, CatalogContent, CatalogRouteTitle, CatalogCardContainer, CatalogCardContent} from "./CatalogStyles";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { loadProducts } from "../../../redux/products/productsSlice";

const Catalog = () => {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.products.products);
    const [selectedCategory, setSelectedCategory] = useState("Todas");
    
    useEffect(() => {
        dispatch(loadProducts());
    }, [dispatch]);

    const filteredProducts =
    selectedCategory === "Todas"
    ? products
    : products.filter((p) => p.category.includes(selectedCategory));

    return (
        <CatalogContainerSection>
            <CatalogRouteTitle>
                <h1>CATALOGO</h1>
            </CatalogRouteTitle>
            <CatalogContent>
                <CatalogFilter onSelectCategory={setSelectedCategory} />
                <CatalogCardContainer>
                    <CatalogCardContent>
                        {filteredProducts.map((product) => (
                            <CatalogCard key={product.id} {...product} />
                        ))}
                    </CatalogCardContent>
                </CatalogCardContainer>
            </CatalogContent>
        </CatalogContainerSection>
    )
}

export default Catalog