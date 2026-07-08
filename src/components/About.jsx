import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-container">

        {/* IMAGEM */}
        <div className="about-image" data-aos="fade-right">
          <img
            src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def"
            alt="Veterinária cuidando de um pet"
          />
        </div>

        {/* TEXTO */}
        <div className="about-text" data-aos="fade-left">
          <h2>Sobre a VitalPet</h2>

          <p>
            Na VitalPet, nossa missão é cuidar da saúde e do bem-estar dos
            animais com excelência, carinho e responsabilidade. Contamos com uma
            equipe de profissionais altamente qualificados e apaixonados pelo
            que fazem.
          </p>

          <p>
            Utilizamos tecnologia moderna e oferecemos um ambiente acolhedor
            para garantir o melhor atendimento possível para seu pet e sua
            família.
          </p>

          <div className="about-highlights">
            <div>✔ Atendimento humanizado</div>
            <div>✔ Equipamentos modernos</div>
            <div>✔ Profissionais especializados</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;