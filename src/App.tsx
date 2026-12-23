import "./App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HeaderSimple } from "./organisms/Header";
import { Footer } from "./organisms/Footer";

const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const Blog = lazy(() => import("./pages/Blog").then(m => ({ default: m.Blog })));
const BlogPost = lazy(() => import("./organisms/BlogPost").then(m => ({ default: m.BlogPost })));
const Projects = lazy(() => import("./pages/Projects").then(m => ({ default: m.Projects })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));

export default function App() {
  return (
    <BrowserRouter>
      <HeaderSimple />
      <main id="main-content" className="app-main">
        <Suspense fallback={<div className="page-loader">Loading...</div>}>
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<About />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
