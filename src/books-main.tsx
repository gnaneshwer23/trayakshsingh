import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import BooksPage from './BooksPage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BooksPage />
  </StrictMode>,
);
