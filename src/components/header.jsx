import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <div>
      <navbar>
        <Link to="/">Home</Link>
        <Link to="/page-b">PageB
        </Link>
        <Link to="/contact">Contact</Link>
      </navbar>
      header
      <hr />
    </div>
  );
}
