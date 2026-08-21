
import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";

const ProductCard = ({ product, addToCart }) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setIsAdded(true);
  };

  return (
    <Box sx={card}>
      {/* КАРТИНКА */}
      <Box
        component="img"
        src={product.image}
        alt={product.name}
        sx={productImage}
      />

      {/* НАЗВАНИЕ */}
      <Typography sx={productName}>
        {product.name}
      </Typography>

      {/* ЦЕНА И КНОПКА */}
      <Box sx={priceContainer}>
        <Box>
          <Typography sx={priceTitle}>
            ЦЕНА:
          </Typography>

          <Typography sx={price}>
            {product.price} €
          </Typography>
        </Box>

        <Button
          onClick={handleAdd}
          sx={{
            ...addButton,
            backgroundColor: isAdded
              ? "#d9d9d9"
              : "#fff",

            "&:hover": {
              backgroundColor: isAdded
                ? "#d9d9d9"
                : "#fff",
            },
          }}
        >
          +
        </Button>
      </Box>
    </Box>
  );
};

export default ProductCard;


// СТИЛИ

const card = {
  width: "386px",
  height: "393px",
  border: "1px solid #d9d9d9",
  borderRadius: "40px",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  padding: "30px",
};

const productImage = {
  width: "100%",
  height: "170px",
  objectFit: "contain",
};

const productName = {
  width: "284px",
  minHeight: "58px",
  fontFamily: "var(--font-family)",
  fontWeight: 400,
  fontSize: "24px",
  color: "#000",
  lineHeight: 1.2,
};

const priceContainer = {
  width: "303px",
  height: "46px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: "auto",
};

const priceTitle = {
  fontFamily: "var(--font-family)",
  fontWeight: 500,
  fontSize: "14px",
  textTransform: "uppercase",
  color: "#666",
};

const price = {
  fontFamily: "var(--second-family)",
  fontWeight: 700,
  fontSize: "24px",
  color: "#000",
};

const addButton = {
  minWidth: "46px",
  width: "46px",
  height: "46px",
  border: "1px solid #000",
  borderRadius: "50%",
  color: "#000",
  fontSize: "22px",
  padding: 0,
};