import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';

export default function PageA() {
  return (
    <div>
      <Header />
      <h1>PageA</h1>
      <Footer />
    </div>
  );
}
