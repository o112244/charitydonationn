import Header from './components/Header';
import Hero from './components/Hero';
import Causes from './components/Causes';
import Impact from './components/Impact';
import DonationForm from './components/DonationForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Causes />
      <Impact />
      <DonationForm />
      <Footer />
    </div>
  );
}

export default App;
