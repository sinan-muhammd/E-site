import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./Components/Home";
import ProductDetails from "./Components/ProductDetails";
import Navbar from "./Components/Navbar";
import LoginPage from "./Components/Loginpage";


function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/login" element={<LoginPage/>}/>
    </Routes>
    </>
  );
}

export default App;

