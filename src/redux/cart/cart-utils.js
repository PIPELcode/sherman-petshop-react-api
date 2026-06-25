export const addItemToCart = (cartItems, cartItemToAdd) => {
    const existingItem = cartItems.find((item) => item.id === cartItemToAdd.id);

    if (existingItem) {
        return cartItems.map((item) =>
            item.id === cartItemToAdd.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
    }

    return [...cartItems, { ...cartItemToAdd, quantity: 1 }];
};

export const clearCart = () => {
    return [];
};


export const quantityDown = (cartItems, cartItemToRemove) => {
    const existingItem = cartItems.find((item) => item.id === cartItemToRemove.id);

    if (existingItem.quantity === 1) {
        return cartItems.filter((item) => item.id !== cartItemToRemove.id);
    }

    return cartItems.map((item) =>
        item.id === cartItemToRemove.id 
        ? { ...item, quantity: item.quantity - 1 } 
        : item
    );
}

export const quantityUp = (cartItems, cartItemToIncrease) => {
    return cartItems.map((item) =>
        item.id === cartItemToIncrease.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
};
