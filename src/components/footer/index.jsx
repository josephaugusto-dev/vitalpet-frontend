import {
  Container,
  Content,
  Column,
  Title,
  Text,
  LinkItem,
  Bottom,
} from './styles';

function Footer() {
  return (
    <Container>
      <Content>
        <Column>
          <Title>VitalPet 🐾</Title>
          <Text>
            Cuidado avançado com carinho que seu pet sente.
          </Text>
        </Column>

        <Column>
          <Title>Links</Title>
          <LinkItem href="/">Home</LinkItem>
          <LinkItem href="/sobre">Sobre</LinkItem>
          <LinkItem href="/servicos">Serviços</LinkItem>
          <LinkItem href="/contato">Contato</LinkItem>
        </Column>

        <Column>
          <Title>Contato</Title>
          <Text>São Paulo - SP</Text>
          <Text>(11) 99999-9999</Text>
          <Text>contato@vitalpet.com</Text>
        </Column>
      </Content>

      <Bottom>
        © {new Date().getFullYear()} VitalPet - Todos os direitos reservados
      </Bottom>
    </Container>
  );
}

export default Footer;