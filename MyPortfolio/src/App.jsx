import React, { useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Pages from "./Components/Pages";
import About from "./Components/About";
import DesignSkills from "./Components/Skill";
import ExperienceEducation from "./Components/Education";
import ContactForm from "./Components/ContactForm";
import ProjectListing from "./Components/Project/ProjectListing";
import ProjectDetail from "./Components/Project/ProjectDetails";
import HireMe from "./Components/HireMe";

import AdminLayout from "./Admin/AdminLayout";
import AdminHome from "./Admin/AdminHome";
import Projects from "./Admin/Projects";
import Contacts from "./Admin/Contacts";
import ProtectedRoute from "./Admin/ProtectedRoute";
import AdminLogin from "./Admin/AdminLogin";

import ScrollToTop from "./Components/ScrollTop";
import Category from "./Admin/Category";
import LoadingScreen from "./Components/LoadingScreen";
import CursorGlow from "./Components/CursorGlow";

const Layout = ({ children }) => {
  const location = useLocation();
  const hideNavbarFooter =
    location.pathname.startsWith("/admin") || location.pathname === "/login";

  return (
    <>
      {!hideNavbarFooter && <Navbar />}
      <ScrollToTop />
      {children}
      {!hideNavbarFooter && <Footer />}
    </>
  );
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Pages />} />
    <Route path="/about" element={<About />} />
    <Route path="/skill" element={<DesignSkills />} />
    <Route path="/educat" element={<ExperienceEducation />} />
    <Route path="/contact" element={<ContactForm />} />
    <Route path="/project" element={<ProjectListing />} />
    <Route path="/hireme" element={<HireMe />} />
    <Route path="/projects/:slug" element={<ProjectDetail />} />
    <Route path="/login" element={<AdminLogin />} />
    <Route
      path="/admin"
      element={
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<AdminHome />} />
      <Route path="projects" element={<Projects />} />
      <Route path="category" element={<Category />} />
      <Route path="contacts" element={<Contacts />} />
    </Route>
  </Routes>
);

const App = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <CursorGlow />
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <BrowserRouter>
          <Layout>
            <AppRoutes />
          </Layout>
        </BrowserRouter>
      )}
    </>
  );
};

export default App;