import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Slider from "./components/Slider";
import Categories from "./components/Categories";
import Testimonials from "./components/Testomonials";
import Footer from "./components/Footer";
import FoodList from "./components/FoodList";
import Checkout from "./components/Checkout";
import PaymentForm from "./pages/PaymentForm";
import About from "./pages/About";
import Contact from "./pages/Contact";
import TermsPrivacy from "./pages/TermsPrivacy";
import Blog from "./pages/Blog";
import Faq from "./pages/Faq";
import Careers from "./pages/Careers";
import Offers from "./pages/Offers";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import Logout from "./pages/Logout";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext"; // ✅ Added
import Wishlist from "./pages/Wishlist";
import FoodDetails from "./pages/FoodDetails";

import "./App.css";


function App() {
  return (
    <WishlistProvider>
      <CartProvider> {/* ✅ Wrap everything with CartProvider too */}
        <Router>
          <Header />

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Banner />
                  <Slider />
                  <Categories />
                  <Testimonials />
                </>
              }
            />
            <Route path="/foods/:category" element={<FoodList />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<PaymentForm />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<TermsPrivacy />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/food-details" element={<FoodDetails />} />
          </Routes>

          <Footer />
        </Router>
      </CartProvider>
    </WishlistProvider>
  );
}

export default App;
