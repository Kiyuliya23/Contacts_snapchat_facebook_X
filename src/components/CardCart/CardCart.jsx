import { Box, Typography, Button } from "@mui/material";

const CardCart = ({ product, onDelete }) => {
  return (
    <Box sx={cardCart}>
      {/* КАРТИНКА ТОВАРА */}
      <Box
        component="img"
        src={product.image}
        alt={product.name}
        sx={productImage}
      />

      {/* РАЗДЕЛИТЕЛЬ */}
      <Box sx={divider} />

      {/* НАЗВАНИЕ */}
      <Typography sx={productName}>
        {product.name}
      </Typography>

      {/* ЦЕНА */}
      <Box sx={priceBox}>
        <Typography sx={priceTitle}>
          ЦЕНА:
        </Typography>

        <Typography sx={price}>
          {product.price} €
        </Typography>
      </Box>

      {/* КНОПКА УДАЛЕНИЯ */}
      <Button
        onClick={() => onDelete(product.id)}
        sx={deleteButton}
      >
        🗑
      </Button>
    </Box>
  );
};

export default CardCart;


// СТИЛИ

const cardCart = {
  width: "860px",
  minHeight: "125px",

  display: "flex",
  alignItems: "center",

  backgroundColor: "#fafafa",
  borderRadius: "10px",

  padding: "20px 24px",
  boxSizing: "border-box",
};

const productImage = {
  width: "180px",
  height: "90px",
  objectFit: "contain",
};

const divider = {
  width: "1px",
  height: "80px",
  backgroundColor: "#d9d9d9",

  marginLeft: "20px",
  marginRight: "32px",
};

const productName = {
  width: "260px",

  fontFamily: "var(--font-family)",
  fontWeight: 400,
  fontSize: "22px",
  lineHeight: 1.2,

  color: "#000",
};

const priceBox = {
  marginLeft: "auto",
  marginRight: "55px",
};

const priceTitle = {
  fontFamily: "var(--font-family)",
  fontWeight: 500,
  fontSize: "12px",

  color: "#666",
};

const price = {
  fontFamily: "var(--second-family)",
  fontWeight: 700,
  fontSize: "22px",

  color: "#000",
};

const deleteButton = {
  minWidth: "52px",
  width: "52px",
  height: "52px",

  borderRadius: "50%",
  backgroundColor: "#f3f3f3",

  color: "#000",
  fontSize: "22px",

  padding: 0,

  "&:hover": {
    backgroundColor: "#e5e5e5",
  },
};