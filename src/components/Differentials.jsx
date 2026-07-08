import React from "react";
import "./Differentials.css";

const differentialsData = [
  {
    title: "Atendimento Humanizado",
    description:
      "Tratamos cada pet com carinho, respeito e atenção individual.",
    icon: "❤️",
  },
  {
    title: "Equipe Especializada",
    description:
      "Profissionais experientes e apaixonados pela saúde animal.",
    icon: "👩‍⚕️",
  },
  {
    title: "Tecnologia Moderna",
    description:
      "Equipamentos de última geração para diagnósticos precisos.",
    icon: "🖥️",
  },
  {
    title: "Ambiente Acolhedor",
    description:
      "Clínica preparada para oferecer conforto e segurança.",
    icon: "🏡",
  },
];

const Differentials = () => {
  return (
    <section className="differentials">
      <div className="differentials-container">

        <div className="differentials-header" data-aos="fade-up">
          <h2>Por que escolher a VitalPet?</h2>
          <p>
            Oferecemos muito mais do que atendimento veterinário — entregamos cuidado de verdade.
          </p>
        </div>

        <div className="differentials-grid">
          {differentialsData.map((item, index) => (
            <div
              className="differential-card"
              key={index}
              data-aos="zoom-in"
            >
              <div className="differential-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Differentials;