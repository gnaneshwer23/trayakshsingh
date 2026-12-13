import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Booker from './Booker.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Booker />
  </StrictMode>,
);
