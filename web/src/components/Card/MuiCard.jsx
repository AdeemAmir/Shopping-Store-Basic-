import * as React from 'react';
import { Card, CardContent, Button, Typography, Box, Rating } from '@mui/material'; // Proper import of Box from MUI
import "./muiCard.css";
import axios from 'axios';


// export default function MuiCard(product) {
//     console.log("MUI CARD LOGGINg", product);
//   return (
//     <Card sx={{ maxWidth: 345 }} style={{margin: "20px 0"}}>
//       {/* <CardMedia
//         component="img"
//         alt="green iguana"
//         height="140"
//         image="/static/images/cards/contemplative-reptile.jpg"
//       /> */}
//       <div>

//         <img  style={{height: 130}}src={product.image}  alt="" />

//       </div>
//       <CardContent>
//         <Typography gutterBottom variant="h5" component="div">
//           ${product.price}
//         </Typography>
//         <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//           Lizards are a widespread group of squamate reptiles, with over 6,000
//           species, ranging across all continents except Antarctica
//         </Typography>
//       </CardContent>
//       <CardActions>
//         <Button size="small">Share</Button>
//         <Button size="small">Learn More</Button>
//       </CardActions>
//     </Card>
//   );
// }

export default function MuiCard({ product, viewDetails, addToCart }) {
  return (
    <Card sx={{ width: 300, margin: 2, position: 'relative' }}>
      <CardContent sx={{ paddingBottom: '60px' }}> {/* Add padding to the bottom to create space for buttons */}
        <img
          src={product.image}
          alt={product.title}
          style={{ width: '100%', height: 150, objectFit: 'contain' }}
        />
        <Typography variant="h6" sx={{ mt: 2 }}>
          {product.title}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
        {product.description.length > 20 ? product.description.slice(0, 50) + '...' : product.description}
        </Typography>
      </CardContent>

      {/* Buttons Container */}
      <Box
        className="card-actions-fixed"
        sx={{
          position: 'absolute',
          bottom: 10,
          left: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'space-around',
          padding: '0 8px',
        }}
      >
        <Button
          className="view-details"
          variant="outlined"
          sx={{
            color: '#83c5be',
            borderColor: '#83c5be',
            padding: '6px 8px',
            width: '45%',
          }}
          onClick={() => viewDetails(product.id)}
        >
          View Details
        </Button>

        <Button
          className="add-to-card"
          variant="contained"
          sx={{
            backgroundColor: '#83c5be',
            color: '#fff',
            padding: '6px 8px',
            width: '45%',
          }}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </Button>
      </Box>
    </Card>
  );
}

