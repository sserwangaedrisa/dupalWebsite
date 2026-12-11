import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import PriceList from "./pages/PriceList";
import About from "./pages/About";
import Shipping from "./pages/Shipping";
import Contact from "./pages/Contact";
import Faq from "./pages/Faq";
import AdminEntry from "./pages/AdminEntry";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminEntry />} />
      <Route path="/admin/*" element={<AdminEntry />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/price-list" element={<PriceList />} />
        <Route path="/about" element={<About />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
