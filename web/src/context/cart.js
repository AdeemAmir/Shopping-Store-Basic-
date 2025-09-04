// cart.js

// Function to get the cart count from localStorage
export const getCartCount = () => {
  const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
  return storedCart.length;
};

// Function to add a product to the cart
export const addProductToCart = (product) => {
  const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
  storedCart.push(product); // Add product to the cart array
  localStorage.setItem('cart', JSON.stringify(storedCart)); // Save the updated cart back to localStorage
};
