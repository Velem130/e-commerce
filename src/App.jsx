// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Kids from "./pages/Kids";
import Curve from "./pages/Curve";
import Beauty from "./pages/Beauty";
import All from "./pages/All";
import Shoes from "./pages/Shoes";
import Living from "./pages/Living";
import Cart from "./pages/Cart1";
import ProductDetail from "./pages/ProductDetail";
import Pay from "./pages/Pay";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/women" element={<Women />} />
        <Route path="/men" element={<Men />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/curve" element={<Curve />} />
        <Route path="/beauty" element={<Beauty />} />
        <Route path="/all" element={<All />} />
        <Route path="/shoes" element={<Shoes />} />
        <Route path="/Living" element={<Living />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pay" element={<Pay />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        
      </Routes>
    </Router>
  );
}

export default App;

