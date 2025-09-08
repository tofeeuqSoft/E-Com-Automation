import Home from "../../pages/Home/Home.jsx";
import About from "../../pages/About/About.jsx";
import Services from "../../pages/Services/Services.jsx";
import Blog from "../../pages/Blog/Blog.jsx";
import Faq from "../../pages/Faq/Faq.jsx";
import Contact from "../../pages/Contact/Contact.jsx";

const Hero = () => {
    return (
        <>
            <Home/>
            <About/>
            <Services/>
            <Blog/>
            <Faq/>
            <Contact/>
        </>
    );
};

export default Hero;