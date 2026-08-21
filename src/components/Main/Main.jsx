
import { Box, Typography } from "@mui/material";
import ProductCard from "../ProductCard/ProductCard";
import banner from "../../assets/banner.svg";

const Main = ({ addToCart }) => {
  return (
    <Box
      component="main"
      sx={{
        width: "1420px",
        margin: "0 auto",
        paddingBottom: "120px",
      }}
    >
      {/* BANNER */}
      <Box
        component="img"
        src={banner}
        alt="Sneaker banner"
        sx={{
          width: "1420px",
          height: "530px",
          display: "block",
          objectFit: "cover",
        }}
      />

      {/* ЗАГОЛОВОК */}
      <Typography
        sx={{
          fontFamily: "var(--font-family)",
          fontWeight: 700,
          fontSize: "36px",
          color: "#000",
          marginTop: "72px",
          marginBottom: "82px",
        }}
      >
        Товары
      </Typography>

      {/* КАРТОЧКИ */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "131px",
        }}
      >
        <ProductCard
          product={{
            image: "https://i.imgur.com/PReV51j.png",
            name: "Мужские Кроссовки Nike Air Double Run",
            price: "280",
            id: "1",
          }}
          addToCart={addToCart}
        />

        <ProductCard
          product={{
            image: "https://i.imgur.com/PReV51j.png",
            name: "Мужские Кроссовки Nike Air Zoom Pegasus",
            price: "430",
            id: "2",
          }}
          addToCart={addToCart}
        />

        <ProductCard
          product={{
            image: "https://i.imgur.com/PReV51j.png",
            name: "Мужские Кроссовки Nike Noar Pegasus",
            price: "230",
            id: "3",
          }}
          addToCart={addToCart}
        />
      </Box>
    </Box>
  );
};

export default Main;

