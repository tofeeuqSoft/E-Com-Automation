import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";     
import "./index.css";
import Layout from "./layout";
import Home  from "./pages/Home/Home.jsx";
import About from './pages/About/About';
import Services from "./pages/Services/Services.jsx";
import Blog from "./pages/Blog/Blog.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import FAQ from "./pages/Faq/Faq.jsx";
import Hero from "./pages/Hero/Hero.jsx";


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element= {<Layout/>}>
    <Route path="" element= {<Hero/>}/>
    <Route path="/home" element= {<Home/>}/>
    <Route path="/about" element= {<About/>}/>
    <Route path="/services" element= {<Services/>}/>
    <Route path="/blog" element= {<Blog/>}/>
    <Route path="/contact" element= {<Contact/>}/>
    <Route path="/faq" element= {<FAQ/>}/>

    </Route>
  )
)

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
