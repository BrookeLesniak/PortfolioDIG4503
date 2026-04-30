import React, { useState } from 'react';
import Navbar from '../components/navbar/navbar';
import inkSeekImg from '../assests/inkSeek.png';
import modesaicImg from '../assests/modesaic.png';
import roseAndReignImg from '../assests/roseAndReign.png';
import cutPaperImg from '../assests/cutPaper.jpeg';
import mixedMediaImg from '../assests/mixedMedia.jpeg';
import acrylicImg from '../assests/AcrylicOnCanvas.jpeg';
import reelifyImg from '../assests/reelify.png';
import wanderlustImg from '../assests/wanderlust.png';
import './projects.css';

const webProjects = [
  {
    title: 'InkSeek',
    desc: 'A UCF capstone project — a platform connecting tattoo artists with clients, featuring artist discovery, portfolio browsing, and appointment booking.',
    image: inkSeekImg,
    url: 'https://students.gaim.ucf.edu/~ja768955/DIG4172/inkseek/',
    repo: 'https://github.com/to236663/inkseek',
  },
  {
    title: 'Modesaic',
    desc: 'A UCF user-centered design project — a fashion discovery app prototype built around mood boards, personal style quizzes, and sustainable shopping.',
    image: modesaicImg,
    url: 'https://www.figma.com/design/fNVQQDjwc0UDD5wR1hOU08/UCD-protoype?node-id=68-2&p=f&t=4xj6WlkquiRsvFn8-0',
  },
  {
    title: 'Reelify',
    desc: 'A movie tracker app built with vanilla JS, Firebase, claude, and TMDB API. Browse movies, track what you\'ve watched, save favorites, and leave star ratings and community reviews, all with cloud storage.',
    image: reelifyImg,
    url: 'https://movietrackermidterm.netlify.app/pages/browse',
    repo: 'https://github.com/BrookeLesniak/midterm',
  },
  {
    title: 'Wanderlust',
    desc: 'A travel wishlist app built with vanilla JS and claude. Browse destinations by region, save favorites, add personal notes and star ratings, and organize destinations into trips.',
    image: wanderlustImg,
    url: 'https://venerable-halva-c5da37.netlify.app/',
    repo: 'https://github.com/BrookeLesniak/travel-wishlist',
  },
  {
    title: 'Rose & Reign',
    desc: 'A multi-page static website for a hair salon featuring a services menu, gallery, booking page, and contact form — created with claude and nanobanna API',
    image: roseAndReignImg,
    url: 'https://deft-lamington-5e4af5.netlify.app/',
    repo: 'https://github.com/BrookeLesniak/week-2-exercise',
  },
];

const artProjects = [
  { title: 'Cut Paper',   desc: 'UCF 2-D design', image: cutPaperImg },
  { title: 'Mixed Media', desc: 'UCF 2-D design', image: mixedMediaImg },
  { title: 'Acrylic',     desc: 'UCF 3-D design', image: acrylicImg },
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="projects-page">
      <Navbar />

      {activeProject && (
        <div className="project-overlay" onClick={() => setActiveProject(null)}>
          <div className="project-overlay-card" onClick={e => e.stopPropagation()}>
            <button
              className="overlay-close"
              aria-label="Close"
              onClick={() => setActiveProject(null)}
            >
              &times;
            </button>

            {activeProject.image ? (
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="overlay-img"
              />
            ) : (
              <div className="overlay-img-placeholder" aria-hidden="true" />
            )}

            <div className="overlay-body">
              <h2>{activeProject.title}</h2>
              <p>{activeProject.desc}</p>
              <div className="overlay-actions">
                {activeProject.url && (
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="test-btn"
                  >
                    Test it out!
                  </a>
                )}
                {activeProject.repo && (
                  <a
                    href={activeProject.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="github-btn"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="projects-content">
        <section className="projects-section">
          <h1>Web</h1>
          <div className="projects-grid web-grid">
            {webProjects.map((project, idx) => (
              <div
                key={idx}
                className="project-card web-card"
                onClick={() => setActiveProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && setActiveProject(project)}
                aria-label={`View ${project.title} details`}
              >
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <div className="card-img-placeholder" aria-hidden="true" />
                )}
                <h3>{project.title}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="projects-section">
          <h1>Art</h1>
          <div className="projects-grid art-grid">
            {artProjects.map((project, idx) => (
              <div key={idx} className="project-card">
                <img src={project.image} alt={project.title} />
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Projects;
