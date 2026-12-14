import Announcement from "./components/announcement";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import FrenchCourses from "./components/french-courses";
import SchoolSubjects from "./components/school-subjects";
import StudentSupport from "./components/student-support";
import Contact from "./components/contact";
import Footer from "./components/footer";


function App() {
  return (
    <div className="min-h-screen bg-white text-[#102447]">
      <Announcement />
      <Navbar />
      <Hero />
      <FrenchCourses />
      <SchoolSubjects />
      <StudentSupport />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;