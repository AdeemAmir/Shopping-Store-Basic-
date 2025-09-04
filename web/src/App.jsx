import React, { useState, useEffect } from 'react'; 
import axios from 'axios';
import Navbar from './components/Navbar/Navbar';
import MuiCard from './components/Card/MuiCard';
import BasicModal from './components/Modal/BasicModal'; // Modal for product details
import { Box } from '@mui/material'; // Ensure Box is imported from MUI
import { useSearchParams } from 'react-router-dom';

function App() {
  const [products, setProducts] = useState([]); // State to hold fetched products
  const [open, setOpen] = useState(false); // State to control modal visibility
  const [selectedProduct, setSelectedProduct] = useState(null); // State to store the selected product
  const [searchParams] = useSearchParams(); // Retrieve search parameters from the URL
  
  const category = searchParams.get('category'); // Get the selected category from the URL

  // Fetch product data on category change or component mount
  useEffect(() => {
    let url = 'https://fakestoreapi.com/products'; // Default API URL for all products

    // If a specific category is selected, update the URL
    if (category && category !== 'all') {
      url = `https://fakestoreapi.com/products/category/${category}`;
    }

    axios.get(url)
      .then((res) => setProducts(res.data))
      .catch((error) => console.log('Error fetching products:', error));
  }, [category]); // Depend on category so that it re-fetches when category changes

  // View product details handler
  const viewDetails = (id) => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setSelectedProduct(res.data);
        setOpen(true); // Open the modal with product details
      })
      .catch((error) => console.error('Error fetching product details:', error));
  };

  // Add to cart handler
  const addToCart = (product) => {
    // Get the current cart from localStorage or create a new array if empty
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Add the selected product to the cart
    cart.push(product);

    // Save the updated cart back to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    console.log('Product added to cart:', product);
  };

  return (
    <div>
      <Navbar />
      {/* BasicModal is being passed the necessary props */}
      <BasicModal
        open={open}
        setOpen={setOpen}
        product={selectedProduct}
      />

      {/* Displaying product cards */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around' }}>
        {products.map((product) => (
          <MuiCard
            key={product.id}
            product={product}
            viewDetails={viewDetails} // Pass the viewDetails function to MuiCard
            addToCart={addToCart} // Pass addToCart function to MuiCard
          />
        ))}
      </div>
    </div>
  );
}

export default App;
