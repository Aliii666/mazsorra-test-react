import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { NavLink, Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import SumPage from "./pages/SumPage";
import MultiplyPage from "./pages/MultiplyPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

const linkBtnSx = {
  color: "white",
  textTransform: "none",
  borderRadius: 2,
  px: 2,
  "&.active": { bgcolor: "rgba(255,255,255,.12)" },
};

export default function App() {
  return (
    <>
      <AppBar position="static" sx={{ bgcolor: "#343a40" }}>
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mr: 2 }}>
            Mi App Bootstrap
          </Typography>

          <Button component={NavLink} to="/Home" end sx={linkBtnSx}>
            Home
          </Button>
          <Button component={NavLink} to="/Usuarios" sx={linkBtnSx}>
            Usuarios
          </Button>
          <Button component={NavLink} to="/Sueldo" sx={linkBtnSx}>
            Sueldo
          </Button>
          <Button component={NavLink} to="/Bono" sx={linkBtnSx}>
            Bono
          </Button>
          <Button component={NavLink} to="/Registro" sx={linkBtnSx}>
            Registro
          </Button>

          <Box sx={{ flex: 1 }} />
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 3 }}>
        <Routes>
          <Route path="/Home" element={<HomePage />} />
          <Route path="/Usuarios" element={<ProductsPage />} />
          <Route path="/Sueldo" element={<SumPage />} />
          <Route path="/Bono" element={<MultiplyPage />} />
          <Route path="/Registro" element={<AboutPage />} />
          <Route path="/*" element={<NotFoundPage />} />
        </Routes>
      </Container>
    </>
  );
}