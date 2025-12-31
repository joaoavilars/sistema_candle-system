import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import styled, { ThemeProvider } from 'styled-components'
import { darkTheme, lightTheme } from './theme'
import GlobalStyle from './GlobalStyle'
import StockPage from './components/Stock/StockPage'

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: ${({ theme }) => theme.colors.secondary};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Title = styled.h1`
  font-size: 1.5rem;
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
`

const Nav = styled.nav`
  margin-left: 2rem;
  
  ul {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0;
    gap: 1.5rem;
  }

  a {
    color: ${({ theme }) => theme.colors.text};
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      color: ${({ theme }) => theme.colors.accent};
    }
  }
`

const ToggleWrapper = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
`

const ToggleInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;
`

const Slider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #2c2c2c;
  transition: .4s;
  border-radius: 24px;
  border: 1px solid #555;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 5px;

  &:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 2px;
    bottom: 2px;
    background-color: white;
    transition: .4s;
    border-radius: 50%;
    z-index: 2;
  }

  input:checked + & {
    background-color: #ffd3b6;
    border-color: #ff8b94;
  }

  input:checked + &:before {
    transform: translateX(26px);
  }
  
  /* Icons */
  .moon {
    color: #f1c40f;
    font-size: 12px;
    z-index: 1;
  }
  
  .sun {
    color: #e67e22;
    font-size: 12px;
    z-index: 1;
  }
`


function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(true)

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme)
  }

  return (
    <ThemeProvider theme={isDarkTheme ? darkTheme : lightTheme}>
      <GlobalStyle />
      <AppContainer>
        <Header>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Title>Candle System</Title>
            <Nav>
              <ul>
                <li>
                  <Link to="/estoque">Controle de Estoque</Link>
                </li>
              </ul>
            </Nav>
          </div>

          <ToggleWrapper title={`Mudar para tema ${isDarkTheme ? 'claro' : 'escuro'}`}>
            <ToggleInput
              type="checkbox"
              checked={!isDarkTheme}
              onChange={toggleTheme}
            />
            <Slider>
              {/* Moon Icon (Left) */}
              <svg className="moon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
              {/* Sun Icon (Right) */}
              <svg className="sun" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            </Slider>
          </ToggleWrapper>
        </Header>

        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          <Routes>
            <Route path="/estoque" element={<StockPage />} />
          </Routes>
        </div>
      </AppContainer>
    </ThemeProvider>
  )
}

export default App
