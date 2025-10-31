import React from 'react';
import PageA from './screens/PageA';
import PageB from './screens/PageB';
import PageC from './screens/PageC';
import PageD from './screens/PageD';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PageA />} />
          <Route path="/page-b" element={<PageB />} />
          <Route path="/page-c" element={<PageC />} />
          <Route path="/page-d" element={<PageD />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
