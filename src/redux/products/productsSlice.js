import { useState, useEffect } from 'react';
import { getAllProducts } from "../../services/product/productServices.js";

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await getAllProducts();
                setProducts(res.data);
            } catch (error) {
                console.error("Error cargando productos", error);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, []);

    return { products, loading };
};