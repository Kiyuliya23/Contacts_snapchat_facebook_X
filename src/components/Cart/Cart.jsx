import { Box, Typography } from "@mui/material";
import CardCart from "../CardCart/CardCart";

const Cart = ({ cart, deleteFromCart }) => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1420px",
        margin: "0 auto",
        paddingTop: "70px",
        paddingBottom: "120px",
        minHeight: "600px",
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: "36px",
          marginBottom: "50px",
        }}
      >
        Корзина
      </Typography>

      {cart.length === 0 ? (
        <Typography
          sx={{
            fontSize: "24px",
            color: "#666",
          }}
        >
          Корзина пуста
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {cart.map((product) => (
            <CardCart
              key={product.id}
              product={product}
              onDelete={deleteFromCart}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Cart;