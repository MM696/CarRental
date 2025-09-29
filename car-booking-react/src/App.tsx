import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import CarGrid from './components/CarGrid.tsx';
import About from './components/About.tsx';
import Footer from './components/Footer.tsx';
import Login from './pages/Login.tsx';
import SignUp from './pages/SignUp.tsx';

// Home Page Component
const HomePage = () => (
  <>
    <Header />
    <main>
      <Hero />
      <CarGrid />
      <About />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App