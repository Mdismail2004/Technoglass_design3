import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact";
import Transport from "./pages/OEM/Transport.jsx"
import ArchitecturalGlass from "./pages/architectural-glass/ArchitecturalGlass";
import AutomotiveGlass from "./pages/automotive-glass/Automotive.jsx";
import Habitat from "./pages/OEM/Habitat.jsx";
import LowE from "./pages/architectural-glass/LowE.jsx";
import Insulated from "./pages/architectural-glass/Insulated.jsx";
import Laminated from "./pages/architectural-glass/Laminated.jsx";
import AfterMarket from "./pages/OEM/AfterMarket.jsx";
import Projects from "./pages/Project/Projects.jsx";
import OEM from "./pages/OEM/OEM.jsx";
import IceEv from "./pages/OEM/IceEv.jsx";
import Strengths from "./pages/Strengths/Strengths.jsx";
import Certification from "./pages/certification/Certification.jsx";
import Tempered from "./pages/HomeCards/Tempered.jsx";
import BendedGlass from "./pages/HomeCards/Bendedglass.jsx";
import MirrorGlass from "./pages/HomeCards/Mirror.jsx";
import BulletResistant from "./pages/HomeCards/BulletResistant.jsx"
import HeatStrengthened from "./pages/HomeCards/HeatStrengthened.jsx";
import Ceramic from "./pages/HomeCards/Ceramic.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/architectural-glass" element={<ArchitecturalGlass />} />
        <Route path="/glass/lowe" element={<LowE />} />
        <Route path="/glass/insulated" element={<Insulated />} />
        <Route path="/glass/laminated" element={<Laminated />} />

        <Route path="/automotive-glass" element={<AutomotiveGlass />} />
        <Route path="/OEM" element={<OEM/>}/>
        <Route path="/OEM/iceev" element={<IceEv/>}/>
        <Route path="/OEM/habitat" element={<Habitat/>}/>
        <Route path="/OEM/aftermarket" element={<AfterMarket />}/>
        <Route path="/OEM/transport" element={<Transport />}/>
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/strengths" element={<Strengths />} />
        <Route path="/certifications" element={<Certification/>}/>
        <Route path="/tempered" element={<Tempered/>}/>
        <Route path="/curve-bending" element={<BendedGlass/>}/>
        <Route path="/mirror" element={<MirrorGlass/>}/>
        <Route path="/bullet-proof" element={<BulletResistant/>}/>
        <Route path="/heat-strengthened" element={<HeatStrengthened/>}/>
        <Route path="/ceramic-frit" element={<Ceramic/>}/>
        {/* <Route path="/ceramic-frit" element={<Ceramic/>}/> */}
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
