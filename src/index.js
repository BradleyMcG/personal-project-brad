import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import Navigation from './Navigation';
import Biography from './Biography';
import Experience from './Experience';
import Skills from './Skills';
import Footer from './Footer';
import Projects from './Projects';

ReactDOM.render(
  <React.StrictMode>
    <Navigation />
    <Biography />
    <Experience />
    <Skills />
    <Projects />
    <Footer />
  </React.StrictMode>,
  document.getElementById('root')
);
