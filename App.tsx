
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Process from "./Process";
import WhyMe from "./WhyMe";
import FinalCTA from "./FinalCTA";
import Contacts from "./Contacts";
import Footer from "./Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <WhyMe />
        <FinalCTA />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
