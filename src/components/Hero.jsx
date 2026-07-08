import React from "react";
import "./Hero.css";

const Hero = () => {
  
  return (
    <section className="hero">

      <div className="hero-container" data-aos="fade-up">


        {/* TEXTO */}
        <div className="hero-text">
          <h1>
            Cuidando do seu pet com <span>amor</span> e excelência
          </h1>

          <p>
            Na VitalPet, oferecemos atendimento veterinário completo com
            profissionais qualificados, tecnologia moderna e muito carinho.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">
              Agendar Consulta
            </button>

            <button className="btn-secondary">
              Nossos Serviços
            </button>
          </div>
        </div>

        {/* IMAGEM */}
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e"
            alt="Cachorro feliz no veterinário"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;