import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './componets/Header/header';
import './index.css'
import Main from './componets/Main/main';
import Footer from './componets/Footer/footer';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Header/>
    <Main/>
    <Footer/>
  </React.StrictMode>
);

