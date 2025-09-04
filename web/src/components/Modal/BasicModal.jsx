// BasicModal.jsx
import * as React from 'react'; // Import React correctly (needed in React 17+)
import { Modal, Box, Typography, Button } from '@mui/material';
import { getCartCount, addProductToCart } from '../../context/cart'; // Import necessary functions

// Modal style
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: 'white',
  padding: 4,
  borderRadius: 2,
};

export default function BasicModal({ open, setOpen, product }) {
  // Handle closing the modal
  const handleClose = () => setOpen(false);

  // If no product, do not render the modal
  if (!product) return null;

  // Handle adding the product to the cart
  const handleAddToCart = () => {
    // Add product to cart and close modal
    addProductToCart(product);
    setOpen(false); // Close the modal after adding the product
  };

  // Get the current cart count using getCartCount
  const cartCount = getCartCount();

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: 150, height: 150, objectFit: 'contain' }}
        />
        <Typography variant="h6" component="h2" sx={{ mt: 2 }}>
          {product.title}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          {product.description}
        </Typography>
        <Typography variant="h5" sx={{ mt: 2 }}>
          ${product.price}
        </Typography>

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>

        <Typography variant="body2" sx={{ mt: 2 }}>
          Items in Cart: {cartCount}
        </Typography>
      </Box>
    </Modal>
  );
}
