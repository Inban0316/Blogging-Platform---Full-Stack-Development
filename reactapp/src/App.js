import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import BlogForm from "./components/BlogForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/posts/new" element={<BlogForm />} />
        <Route path="/posts/:id" element={<BlogDetail />} />
        <Route path="/posts/:id/edit" element={<BlogForm />} />
      </Routes>
    </Router>
  );
}

export default App;
