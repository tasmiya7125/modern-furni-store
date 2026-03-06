import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

/* IMAGES */
import product1 from "../assets/images/product1.jpg";
import product2 from "../assets/images/product3.webp";
import product3 from "../assets/images/product4.jpg";
import product4 from "../assets/images/product5.webp";
import product5 from "../assets/images/product6.jpeg";
import product6 from "../assets/images/product7.jpeg";
import product7 from "../assets/images/product8.jpg";
import product8 from "../assets/images/product9.jpeg";
import product10 from "../assets/images/product10.jpg";
import product11 from "../assets/images/product11.webp";
import product12 from "../assets/images/product12.jpg";
import product13 from "../assets/images/product13.webp";
import product14 from "../assets/images/product14.jpeg";
import product15 from "../assets/images/product15.jpg";
import product16 from "../assets/images/product16.jpeg";
import product17 from "../assets/images/product17.webp";
import product18 from "../assets/images/product18.webp";
import product19 from "../assets/images/product19.webp";
import product20 from "../assets/images/product20.jpeg";
import product21 from "../assets/images/product21.webp";
import product22 from "../assets/images/product22.jpg";
import product23 from "../assets/images/product23.jpg";
import product24 from "../assets/images/product24.webp";
import product25 from "../assets/images/product25.webp";
import product26 from "../assets/images/product26.webp";
import product27 from "../assets/images/product27.webp";
import product28 from "../assets/images/product28.webp";
import product29 from "../assets/images/product29.webp";
import product30 from "../assets/images/product30.webp";
import product31 from "../assets/images/product31.webp";
import product32 from "../assets/images/product32.webp";
import product33 from "../assets/images/product33.jpg";

const Products = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("All");

  const products = [
    { id: 1, name: "Designer Metal Banquet Chair", category: "Office", price: 1799, oldPrice: 1999, img: product1 },
    { id: 2, name: "Wooden Table in Margao", category: "Living", price: 2099, oldPrice: 2399, img: product2 },
    { id: 3, name: "Wakefit Mars Upholstered Storage Bed", category: "Bedroom", price: 6699, oldPrice: 8699, img: product3 },
    { id: 4, name: "Wakefit Campus Study Table", category: "Office", price: 1799, oldPrice: 1999, img: product4 },
    { id: 5, name: "Windsor Grey 7 Seater Sofa Set", category: "Living", price: 9999, oldPrice: 10499, img: product5 },
    { id: 6, name: "Rectangle Wooden Dining Table", category: "Dining", price: 2649, oldPrice: 2899, img: product6 },
    { id: 7, name: "Furniliving Velvet Accent Chair", category: "Office", price: 1749, oldPrice: 1999, img: product7 },
    { id: 8, name: "Modern Bedroom Furniture Set", category: "Bedroom", price: 9849, oldPrice: 9999, img: product8 },
    { id: 9, name: "Office Computer Desk", category: "Bedroom", price: 5899, oldPrice: 5199, img: product10 },
    { id: 10, name: "King Size Wooden Bed", category: "Bedroom", price: 12999, oldPrice: 15999, img: product11 },
    { id: 11, name: "Bedside Table", category: "Bedroom", price: 9399, oldPrice: 9599, img: product12 },
    { id: 12, name: "Glass Top Dining Table", category: "Bedroom", price: 9899, oldPrice: 9199, img: product13 },
    { id: 13, name: "Recliner Chair", category: "Bedroom", price: 10999, oldPrice: 13999, img: product14 },
    { id: 14, name: "Bookshelf Storage Unit", category: "Bedroom", price: 5999, oldPrice: 7999, img: product15 },
    { id: 15, name: "Wooden Shoe Rack", category: "Living", price: 4999, oldPrice: 6999, img: product16 },
    { id: 16, name: "Office Swivel Chair", category: "Office", price: 1799, oldPrice: 1999, img: product17 },
    { id: 17, name: "Kids Study Table", category: "Living", price: 5549, oldPrice: 6749, img: product18 },
    { id: 18, name: "Modular Kitchen Cabinet", category: "Living", price: 5399, oldPrice: 6799, img: product19 },
    { id: 19, name: "Dining Bench Seat", category: "Living", price: 6449, oldPrice: 6649, img: product20 },
    { id: 20, name: "Luxury Sofa Chair", category: "Living", price: 1899, oldPrice: 2199, img: product21 },
    { id: 21, name: "Wall Mounted Shelf", category: "Dining", price: 5299, oldPrice: 6499, img: product22 },
    { id: 22, name: "Office Filing Cabinet", category: "Dining", price: 6699, oldPrice: 7999, img: product23 },
    { id: 23, name: "Queen Size Bed Frame", category: "Dining", price: 9099, oldPrice: 13999, img: product24 },
    { id: 24, name: "Side Table with Drawer", category: "Dining", price: 4349, oldPrice: 5549, img: product25 },
    { id: 25, name: "Wooden Dressing Table", category: "Dining", price: 2799, oldPrice: 3099, img: product26 },
    { id: 26, name: "Office Workstation Desk", category: "Dining", price: 1999, oldPrice: 2299, img: product27 },
    { id: 27, name: "Dining Crockery Unit", category: "Office", price: 1899, oldPrice: 2199, img: product28 },
    { id: 28, name: "Compact Sofa Cum Bed", category: "Office", price: 9199, oldPrice: 11499, img: product29 },
    { id: 29, name: "Bedroom Storage Chest", category: "Office", price: 1649, oldPrice: 1899, img: product30 },
    { id: 30, name: "Office Corner Table", category: "Office", price: 1499, oldPrice: 1699, img: product31 },
    { id: 32, name: "Round Wooden Dining Table Set", category: "Dining", price: 1599, oldPrice: 1999, img: product32 },
    { id: 33, name: "Modern Living Room Sofa Set", category: "Living", price: 18999, oldPrice: 22999, img: product33 }
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="ux983-shop-wrapper">
      <aside className="ux983-filter-panel">
        <h4>Categories</h4>
        <ul className="ux983-category-list">
          {["All", "Bedroom", "Living", "Dining", "Office"].map((cat) => (
            <li
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === "All" ? "All Products" : `${cat} Furniture`}
            </li>
          ))}
        </ul>
      </aside>

      <section className="ux983-product-area">
        <div className="ux983-product-grid">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="ux983-product-card"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="ux983-img-wrap">
                <img src={product.img} alt={product.name} />
                <div className="ux983-hover-actions">
                  <button
                    className="ux983-hover-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    🛒
                  </button>
                </div>
              </div>

              <h5>{product.name}</h5>
              <p className="ux983-price">
                ₹{product.price}.00 <span>₹{product.oldPrice}.00</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Products;
