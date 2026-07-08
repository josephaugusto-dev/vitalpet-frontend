import styled from 'styled-components';

export const Container = styled.footer`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 40px 20px;
  margin-top: 60px;
`;

export const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 30px;
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Title = styled.h3`
  margin-bottom: 10px;
`;

export const Text = styled.p`
  font-size: 14px;
  opacity: 0.8;
`;

export const LinkItem = styled.a`
  font-size: 14px;
  opacity: 0.8;
  transition: 0.3s;

  &:hover {
    opacity: 1;
  }
`;

export const Bottom = styled.div`
  margin-top: 30px;
  text-align: center;
  font-size: 13px;
  opacity: 0.7;
`;