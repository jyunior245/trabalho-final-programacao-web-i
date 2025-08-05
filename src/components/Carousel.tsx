import React, { useState, useEffect, useRef } from 'react';
import { CarouselItem } from '../types';
import './Carousel.css';

interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  interval?: number;
  showNavigation?: boolean;
  showIndicators?: boolean;
}

const Carousel: React.FC<CarouselProps> = ({
  items,
  autoPlay = true,
  interval = 5000,
  showNavigation = true,
  showIndicators = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Função para ir para o próximo slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  // Função para ir para o slide anterior
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  // Função para ir para um slide específico
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Função para pausar o carrossel
  const pauseCarousel = () => {
    setIsPaused(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // Função para retomar o carrossel
  const resumeCarousel = () => {
    setIsPaused(false);
  };

  // Função para reiniciar o temporizador
  const restartTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (autoPlay && !isPaused) {
      intervalRef.current = setInterval(nextSlide, interval);
    }
  };

  // Configurar o autoplay
  useEffect(() => {
    if (autoPlay && !isPaused) {
      intervalRef.current = setInterval(nextSlide, interval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoPlay, interval, isPaused, items.length]);

  // Reiniciar timer quando o slide muda manualmente
  useEffect(() => {
    restartTimer();
  }, [currentIndex]);

  // Limpar interval ao desmontar
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  if (!items || items.length === 0) {
    return <div className="carousel-empty">Nenhum item para exibir</div>;
  }

  return (
    <div 
      className="carousel"
      onMouseEnter={pauseCarousel}
      onMouseLeave={resumeCarousel}
    >
      <div className="carousel-container">
        <div 
          className="carousel-track"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            transition: 'transform 0.5s ease-in-out'
          }}
        >
          {items.map((item, index) => (
            <div key={item.id} className="carousel-slide">
              <div className="carousel-content">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="carousel-image"
                />
                <div className="carousel-overlay">
                  <h3 className="carousel-title">{item.title}</h3>
                  <p className="carousel-description">{item.description}</p>
                  {item.link && (
                    <a href={item.link} className="btn btn-primary">
                      Saiba Mais
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navegação */}
      {showNavigation && items.length > 1 && (
        <>
          <button 
            className="carousel-nav carousel-prev"
            onClick={() => {
              prevSlide();
              restartTimer();
            }}
            aria-label="Slide anterior"
          >
            ‹
          </button>
          <button 
            className="carousel-nav carousel-next"
            onClick={() => {
              nextSlide();
              restartTimer();
            }}
            aria-label="Próximo slide"
          >
            ›
          </button>
        </>
      )}

      {/* Indicadores */}
      {showIndicators && items.length > 1 && (
        <div className="carousel-indicators">
          {items.map((_, index) => (
            <button
              key={index}
              className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => {
                goToSlide(index);
                restartTimer();
              }}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Status de pausa */}
      {isPaused && (
        <div className="carousel-pause-indicator">
          Pausado
        </div>
      )}
    </div>
  );
};

export default Carousel; 