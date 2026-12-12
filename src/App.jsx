import Announcement from "./components/announcement";
import Navbar from "./components/navbar";
import Hero from "./components/hero";



function App() {
  return (
    <div className="min-h-screen bg-white text-[#102447]">
      <Announcement />
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;