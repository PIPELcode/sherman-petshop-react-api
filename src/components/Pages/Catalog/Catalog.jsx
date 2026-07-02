import CatalogCard from "./CatalogCard/CatalogCard";
import CatalogFilter from "./CatalogFilter/CatalogFilter";
import { CatalogContainerSection, CatalogContent, CatalogRouteTitle, CatalogCardContainer, CatalogCardContent } from "./CatalogStyles";
import { useState, useEffect } from "react";
import { useProducts } from "../../../redux/products/productsSlice.js";

const Catalog = () => {
    const { products, loading } = useProducts();
    const [selectedCategory, setSelectedCategory] = useState("Todas");

    useEffect(() => {
        console.log("Datos crudos recibidos:", products);
    }, [products]);
    
    const safeProducts = Array.isArray(products) ? products : [];

    const filteredProducts = selectedCategory === "Todas"
        ? safeProducts
        : safeProducts.filter((p) => {
            return p.category?.some(cat => 
                cat.toLowerCase() === selectedCategory.toLowerCase()
            );
    });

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