import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Carousel from './components/Carousel';
import ProjectFilter from './components/ProjectFilter';
import ProjectCard from './components/ProjectCard';
import ContactForm from './components/ContactForm';
import BackToTop from './components/BackToTop';
import { projects, carouselItems, technologies, testimonials } from './data/mockData';
import { Project } from './types';
import './App.css';

const App: React.FC = () => {
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);

  const handleFilterChange = (projects: Project[]) => {
    setFilteredProjects(projects);
  };

  return (
    <AppProvider>
      <div className="app">
        <Navbar />
        
        <main className="main-content">
          {/* Hero Section com Carousel */}
          <section className="hero-section">
            <div className="container">
              <h1 className="hero-title">
                Desenvolvimento Web Moderno
              </h1>
              <p className="hero-subtitle">
                Criamos soluções digitais inovadoras e responsivas
              </p>
            </div>
            <Carousel items={carouselItems} />
          </section>

          {/* Seção de Depoimentos */}
          <section className="testimonials-section">
            <div className="container">
              <h2>O que nossos clientes dizem</h2>
              <div className="testimonials-grid">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="testimonial-card">
                    <div className="testimonial-quote">"</div>
                    <p className="testimonial-text">{testimonial.text}</p>
                    <div className="testimonial-author">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="testimonial-avatar"
                      />
                      <div className="testimonial-info">
                        <h4 className="testimonial-name">{testimonial.name}</h4>
                        <p className="testimonial-role">
                          {testimonial.role} da {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Seção de Portfólio */}
          <section className="portfolio-section">
            <div className="container">
              <ProjectFilter 
                projects={projects}
                technologies={technologies}
                onFilterChange={handleFilterChange}
              />
              
              <div className="projects-grid">
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))
                ) : (
                  <div className="no-projects">
                    <h3>Nenhum Projeto!</h3>
                    <p>Não há projetos que correspondam ao filtro selecionado.</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Seção de Contato */}
          <section className="contact-section">
            <div className="container">
              <ContactForm />
            </div>
          </section>
        </main>

        <BackToTop />
      </div>
    </AppProvider>
  );
};

export default App; 