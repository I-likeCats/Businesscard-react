import About from "./components/About"
import Footer from "./components/Footer"
import Info from "./components/Info"
import Interests from "./components/Interests";

export default function App() {
  return(
    <main className="main">
      <img className="info__img" src="/cat.jpg" alt="Img of a cat"/>
      <div className="main__text">
        <Info />
        <About />
        <Interests />
      </div>
      <Footer />
    </main>
  );
}