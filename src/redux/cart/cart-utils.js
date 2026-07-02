export const addItemToCart = (cartItems, product) => {
    let itemExists = false;
    
    const newCart = cartItems.reduce((acc, item) => {
        if (item.id === product.id) {
        itemExists = true;
        acc.push({ ...item, quantity: item.quantity + 1 });
        } else {
        acc.push(item);
        }
        return acc;
    }, []);

    return itemExists ? newCart : [...newCart, { ...product, quantity: 1 }];
};

export const clearCart = () => {
    return [];
};


export const quantityDown = (cartItems, product) => {
    return cartItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter(item => item.quantity > 0);
};

export const quantityUp = (cartItems, cartItemToIncrease) => {
    return cartItems.map((item) => item.id === cartItemToIncrease.id? { ...item, quantity: item.quantity + 1 }: item);
};
