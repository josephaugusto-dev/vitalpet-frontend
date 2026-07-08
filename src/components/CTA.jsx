import React from "react";
import "./CTA.css";

const CTA = () => {
  return (
    <section className="cta" data-aos="fade-up">
      <div className="cta-container">

        <h2>Seu pet merece o melhor cuidado</h2>

        <p>
          Agende agora uma consulta e garanta saúde, bem-estar e qualidade de vida para seu melhor amigo.
        </p>

        <button className="cta-button">
          Agendar Consulta
        </button>

      </div>
    </section>
  );
};

export default CTA;