import React from 'react';
import './Home.css';


const Home: React.FC = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-blue-500 text-white">
      <header className="header">
        <h1>Central Farma</h1>
        <p>Central Farma: sua saúde no centro de tudo.</p>
      </header>

      <section className="hero">
        <h2>Bem-vindo à sua farmácia de confiança</h2>
        <p>Oferecemos medicamentos, produtos de higiene, dermocosméticos e muito mais.</p>
        <button>Ver produtos</button>
      </section>

      <section className="services">
        <h2>Nossos serviços</h2>
        <ul>
          <li>💊 Venda de medicamentos com e sem receita</li>
          <li>🧴 Produtos de beleza e cuidados pessoais</li>
          <li>📦 Entrega rápida em Salvador e região</li>
          <li>🩺 Aconselhamento farmacêutico gratuito</li>
        </ul>
      </section>

      <footer className="footer">
        <p>&copy; 2025 Central Farma. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default Home;
