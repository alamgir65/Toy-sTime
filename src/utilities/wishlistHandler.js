const getItemFromWishlist = () => {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
}

const addItemToWishlist = (itemId) => {
    const wishlist = getItemFromWishlist();
    if(wishlist.includes(itemId)) return;
    wishlist.push(itemId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

const removeItemFromWishlist = (itemId) => {
    let wishlist = getItemFromWishlist();
    wishlist = wishlist.filter(id => id !== itemId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

export { getItemFromWishlist, addItemToWishlist, removeItemFromWishlist };