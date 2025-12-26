import React, { useState } from "react";
import "./Projects.css";
import heroProjects from "../../assets/Project Folder/Phead.jpeg";

import imgEndowment from "../../assets/Project Folder/EndowmentBuilding.jpg";
import imgAirport from "../../assets/Project Folder/Internationalairport.jpeg";
import Haramean_Really_Way_station_Makkah from "../../assets/Project Folder/Haramean_Really_Way_station_Makkah.png";
import jeddahrailway from "../../assets/Project Folder/HarameanreallyWayStationJeddah.jpg";
import RailwaystationRabigh from "../../assets/Project Folder/RailwaystationRabigh.jpg";
import RitzCarlton from "../../assets/Project Folder/RitzCarlton.jpg";
import SaudiNationalBank from "../../assets/Project Folder/SaudiNationalBank.jpg";
import Al_Rajhi_Bank from "../../assets/Project Folder/RajhiBank.jpg";
import Riyadh_Metro_Station from "../../assets/Project Folder/Riyadh_Metro_Station.png";
import StarsAvenue from "../../assets/Project Folder/StarsAvenue.jpg";
import Kaust from "../../assets/Project Folder/Kaust.webp";
import Bhoga from "../../assets/Project Folder/Bhoga.jpg";
import AlAndalusMall from "../../assets/Project Folder/Al-Andalus-Mall.jpg";
import KingAbdullahSportCity from "../../assets/Project Folder/King-Abdullah-Sport-City.jpg";

const projectData = [
  {
    title: "King Abdul Aziz Endowment Building",
    location: "Makkah, Saudi Arabia",
    img: imgEndowment,
    category: "Commercial",
  },
  {
    title: "King Abdulaziz International Airport",
    location: "Jeddah, Saudi Arabia",
    img: imgAirport,
    category: "Airports",
  },
  {
    title: "Haramain Railway Station – Makkah",
    location: "Makkah, Saudi Arabia",
    img: Haramean_Really_Way_station_Makkah,
    category: "Railway Stations",
  },
  {
    title: "Haramain Railway Station – Jeddah",
    location: "Jeddah, Saudi Arabia",
    img: jeddahrailway,
    category: "Railway Stations",
  },
  {
    title: "Haramain Railway Station – Rabigh",
    location: "Rabigh, Saudi Arabia",
    img: RailwaystationRabigh,
    category: "Railway Stations",
  },
  {
    title: "The Ritz-Carlton",
    location: "Jeddah, Saudi Arabia",
    img: RitzCarlton,
    category: "Hospitality",
  },
  {
    title: "Saudi National Bank",
    location: "Saudi Arabia",
    img: SaudiNationalBank,
    category: "Banks",
  },
  {
    title: "Al-Rajhi Bank",
    location: "Saudi Arabia",
    img: Al_Rajhi_Bank,
    category: "Banks",
  },
  {
    title: "Riyadh Metro Station",
    location: "Riyadh, Saudi Arabia",
    img: Riyadh_Metro_Station,
    category: "Railway Stations",
  },
  {
    title: "Stars Avenue",
    location: "Jeddah, Saudi Arabia",
    img: StarsAvenue,
    category: "Malls",
  },
  {
    title: "KAUST University",
    location: "Thuwal, Saudi Arabia",
    img: Kaust,
    category: "Education",
  },
  {
    title: "Boga Restaurant",
    location: "Saudi Arabia",
    img: Bhoga,
    category: "Restaurants",
  },
  {
    title: "Alandalus Mall",
    location: "Jeddah, Saudi Arabia",
    img: AlAndalusMall,
    category: "Malls",
  },
  {
    title: "King Abdullah Sports City",
    location: "Jeddah, Saudi Arabia",
    img: KingAbdullahSportCity,
    category: "Sports",
  },
];

const categories = [
  "All",
  "Commercial",
  "Airports",
  "Railway Stations",
  "Hospitality",
  "Banks",
  "Education",
  "Restaurants",
  "Malls",
  "Sports",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectData
      : projectData.filter((p) => p.category === activeCategory);

  return (
    <>
      <div
        className="projects-hero"
        style={{ backgroundImage: `url(${heroProjects})` }}
      >
        <div className="projects-hero-overlay">
          <div className="projects-hero-content">
            <h1>Projects</h1>
            <p>Landmark architectural glass projects across Saudi Arabia</p>
          </div>
        </div>
      </div>

      <div className="projects-container">
        <h2 className="projects-header">Our Projects</h2>

        <div className="filter-container">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div className="project-card" key={index}>
              <img src={project.img} alt={project.title} />
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;
