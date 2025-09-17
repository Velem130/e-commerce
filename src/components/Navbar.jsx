// components/Navbar.jsx
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartItems } = useContext(CartContext);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white fixed top-0 left-0 w-full z-50 shadow px-4 py-3 flex items-center justify-between">
      <Link to="/" className="text-4xl font-extrabold">SHEIN</Link>

      <div className="hidden md:flex gap-6 font-medium">
        <Link to="/women">Women</Link>
        <Link to="/men">Men</Link>
        <Link to="/kids">Kids</Link>
        <Link to="/curve">Curve</Link>
        <Link to="/beauty">Beauty</Link>
        <Link to="/shoes">Shoes</Link>
        <Link to="/living">Home & Living</Link>
        <Link to="/">Home</Link>
        <Link to="/all">All</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/cart" className="relative">
          <FaShoppingCart size={22} className="text-gray-700" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              {cartItems.length}
            </span>
          )}
        </Link>

        <div className="md:hidden">
          {isOpen ? (
            <FaTimes size={24} onClick={toggleMenu} className="cursor-pointer" />
          ) : (
            <FaBars size={24} onClick={toggleMenu} className="cursor-pointer" />
          )}
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-[70%] bg-white shadow-md z-50 p-6 md:hidden">
          <ul className="space-y-4 text-lg font-medium">
            <li><Link to="/women" onClick={() => setIsOpen(false)}>Women</Link></li>
            <li><Link to="/men" onClick={() => setIsOpen(false)}>Men</Link></li>
            <li><Link to="/kids" onClick={() => setIsOpen(false)}>Kids</Link></li>
            <li><Link to="/curve" onClick={() => setIsOpen(false)}>Curve</Link></li>
            <li><Link to="/beauty" onClick={() => setIsOpen(false)}>Beauty</Link></li>
            <li><Link to="/shoes" onClick={() => setIsOpen(false)}>Shoes</Link></li>
            <li><Link to="/living" onClick={() => setIsOpen(false)}>Home & Living</Link></li>
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/all" onClick={() => setIsOpen(false)}>All</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

