import React from "react";
import "./Services.css";

const servicesData = [
  {
    title: "Consultas Veterinárias",
    description:
      "Atendimento completo para avaliação da saúde do seu pet com profissionais experientes.",
    icon: "🐶",
  },
  {
    title: "Vacinação",
    description:
      "Proteção essencial com vacinas seguras e atualizadas para todas as idades.",
    icon: "💉",
  },
  {
    title: "Cirurgias",
    description:
      "Procedimentos realizados com tecnologia moderna e total segurança.",
    icon: "🏥",
  },
  {
    title: "Banho e Tosa",
    description:
      "Cuidado e higiene para deixar seu pet sempre limpo e feliz.",
    icon: "🛁",
  },
];

const Services = () => {
  return (
    <section className="services">
      <div className="services-container">

        <div className="services-header" data-aos="fade-up">
          <h2>Nossos Serviços</h2>
          <p>
            Oferecemos tudo que seu pet precisa para viver com saúde e felicidade.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div
              className="service-card"
              key={index}
              data-aos="fade-up"
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;