import './App.css'; // You can add global styles here if needed
import Features from './components/Features';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Testimonials from './components/Testimonials';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
    </div>
  );
}

export default App;
