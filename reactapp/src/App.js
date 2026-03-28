import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";

const BlogList = lazy(() => import("./components/BlogList"));
const BlogDetail = lazy(() => import("./components/BlogDetail"));
const BlogForm = lazy(() => import("./components/BlogForm"));
const Login = lazy(() => import("./components/Login"));
const Register = lazy(() => import("./components/Register"));
const AuthorDashboard = lazy(() => import("./components/AuthorDashboard"));
const SampleData = lazy(() => import("./components/SampleData"));

function App() {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f8f9fa",
      color: "#212529"
    }}>
      <Router>
        <Navigation />
        <div style={{ padding: "20px" }}>
          <Suspense fallback={<div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>}>
            <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/posts/new" element={<BlogForm />} />
            <Route path="/posts/:id" element={<BlogDetail />} />
            <Route path="/posts/:id/edit" element={<BlogForm />} />
            <Route path="/dashboard" element={<AuthorDashboard />} />
            <Route path="/sample-data" element={<SampleData />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </div>
  );
}

export default App;
