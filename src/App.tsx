import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { Suspense } from "react";
import "@/styles/globals.scss";

const Home = React.lazy(() => import("@/features/search/pages/Home"));
const SearchResults = React.lazy(() => import("@/features/search/pages/SearchResultsPage"));
const ProductDetailPage = React.lazy(() => import("@/features/product/pages/ProductDetailPage"));

export default function App() {
  return (
    <Router>
      <Suspense fallback={<div className="container"><p>Cargando…</p></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<SearchResults />} />
          <Route path="/items/:id" element={<ProductDetailPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
