import Announcement from "./components/announcement";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import FrenchCourses from "./components/french-courses";


function App() {
  return (
    <div className="min-h-screen bg-white text-[#102447]">
      <Announcement />
      <Navbar />
      <Hero />
      <FrenchCourses />
    </div>
  );
}

export default App;