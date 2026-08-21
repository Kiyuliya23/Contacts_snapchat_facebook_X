import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Box
      component="header"
      sx={{
        width: "100%",
        height: "110px",
        backgroundColor: "#3b3c3d",
      }}
    >
      <Box
        sx={{
          width: "1420px",
          height: "100%",
          margin: "0 auto",

          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{
            fontWeight: 900,
            fontSize: "20px",
            color: "#fff",
          }}
        >
          СНИКЕР - МАГАЗИН
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "64px",
          }}
        >
          <Button
            component={Link}
            to="/"
            sx={{
              fontWeight: 600,
              fontSize: "15px",
              color: "#fff",
              textTransform: "none",
              minWidth: "auto",
              p: 0,
            }}
          >
            ГЛАВНАЯ
          </Button>

          <Button
            component={Link}
            to="/cart"
            sx={{
              fontWeight: 600,
              fontSize: "15px",
              color: "rgba(255, 255, 255, 0.5)",
              textTransform: "none",
              minWidth: "auto",
              p: 0,
            }}
          >
            Корзина
          </Button>

          <Button
            component={Link}
            to="/contacts"
            sx={{
              fontWeight: 600,
              fontSize: "15px",
              color: "rgba(255, 255, 255, 0.5)",
              textTransform: "none",
              minWidth: "auto",
              p: 0,
            }}
          >
            КОНТАКТЫ
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;


 