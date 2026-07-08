import {
  Container,
  Content,
  Logo,
  Nav,
  Button,
} from './styles';

import { Link } from 'react-router-dom';

function Header() {
  return (
    <Container>
      <Content>
        <Logo>VitalPet 🐾</Logo>

        <Nav>
          <Link to="/">Home</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/servicos">Serviços</Link>
          <Link to="/contato">Contato</Link>
        </Nav>

        <Button
          href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta"
          target="_blank"
        >
          Agendar
        </Button>
      </Content>
    </Container>
  );
}

export default Header;