import React from "react";
import "./Testimonials.css";

const testimonialsData = [
  {
    name: "Mariana Silva",
    comment:
      "A VitalPet cuidou do meu cachorro com tanto carinho que virei cliente fiel. Atendimento impecável!",
  },
  {
    name: "Carlos Oliveira",
    comment:
      "Profissionais extremamente competentes. Me senti seguro desde o primeiro atendimento.",
  },
  {
    name: "Fernanda Souza",
    comment:
      "Estrutura moderna e equipe maravilhosa. Recomendo de olhos fechados!",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="testimonials-container">

        <div className="testimonials-header" data-aos="fade-up">
          <h2>O que nossos clientes dizem</h2>
          <p>
            Veja a experiência de quem já confia na VitalPet
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonialsData.map((item, index) => (
            <div
              className="testimonial-card"
              key={index}
              data-aos="fade-up"
            >
              <div className="stars">⭐⭐⭐⭐⭐</div>

              <p className="comment">"{item.comment}"</p>

              <h4 className="name">- {item.name}</h4>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;