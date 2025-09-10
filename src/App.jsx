import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Container from "./components/Container";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import { UserProvider } from "./contexts/UserContext";
import { ProductProvider } from "./contexts/ProductsContext";
import { ThemeProvider } from "./contexts/ThemeContext";

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <UserProvider>
          <ProductProvider>
            <Header />
            <Container>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/add" element={<AddProduct />} />
              </Routes>
            </Container>
          </ProductProvider>
        </UserProvider>
      </ThemeProvider>
    </Router>
  );
}
