import styled from 'styled-components';

export const Container = styled.header`
  width: 100%;
  height: 80px;
  background-color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 999;
`;

export const Content = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
`;

export const Logo = styled.h1`
  font-size: 20px;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: bold;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 30px;

  a {
    color: ${({ theme }) => theme.colors.text};
    font-size: 16px;
    transition: 0.3s;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const Button = styled.a`
  background-color: ${({ theme }) => theme.colors.accent};
  color: white;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: bold;
  transition: 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;