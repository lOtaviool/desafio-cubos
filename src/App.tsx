
import { QueryClient, QueryClientProvider } from 'react-query';
import { BrowserRouter } from 'react-router-dom';
import './App.css'
import { Router } from './router';
import Header from './components/header';
import styled from 'styled-components';

const Body = styled.div`
    display: flex;
    flex-direction: column;
`

function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Body>
          <Header></Header>
          <Router></Router>
        </Body>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
