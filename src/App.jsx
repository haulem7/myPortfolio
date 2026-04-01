import About from './sections/About';
import Hero from './sections/Hero';
import Navbar from './sections/Navbar';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import Experiences from './sections/Experiences';
import Projects from './sections/Projects';
import Testimonial from './sections/Testimonials';

const App = () => {
  return (
    <div className='container mx-auto max-w-7xl'>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experiences />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  )
}

export default App