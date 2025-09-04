import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating'; // Import Rating component
import Button from '@mui/material/Button';

export default function ProductDetail({ product, addToCart, buyNow }) {
  return (
    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <img 
        src={product.image} 
        alt={product.title} 
        style={{ width: 150, height: 150, objectFit: 'contain' }} 
      />
      
      <Typography variant="h6" component="h2" sx={{ mt: 2, fontWeight: 'bold' }}>
        {product.title}
      </Typography>
      
      <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary', fontSize: '14px' }}>
        {product.description}
      </Typography>
      
      <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>
        ${product.price}
      </Typography>

      {/* Rating Component */}
      <Rating 
        name="product-rating" 
        value={product.rating.rate} 
        readOnly 
        sx={{ mt: 2, fontSize: '1.5rem', color: '#FFB400' }} // Adjust size and color
      />

      {/* Action Buttons */}
      <Button 
        variant="contained" 
        sx={{ mt: 2, mb: 1, width: '80%' }} 
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </Button>

      <Button 
        variant="contained" 
        sx={{ mt: 1, width: '80%' }} 
        onClick={() => buyNow(product)}
      >
        Buy Now
      </Button>
    </Box>
  );
}
