// src/App.js
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Register from './Register';
import Card from './Card';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        {/* Шапка сайта с навигацией */}
        <header className="header">
          <div className="container">
            <h1 className="logo">⚛️ React Учебник</h1>
            <nav className="nav">
              <Link to="/">Главная</Link>
              <Link to="/about">О нас</Link>
              <Link to="/register">Регистрация</Link>
            </nav>
          </div>
        </header>

        {/* Главный блок (только на главной странице) */}
        <Routes>
          <Route path="/" element={
            <>
              <section className="hero">
                <div className="container">
                  <h2>Привет, я изучаю React!</h2>
                  <p>Создаю современные веб-приложения с удовольствием</p>
                  <Link to="/register" className="btn">Начать учиться →</Link>
                </div>
              </section>

              <section className="cards-section">
                <div className="container">
                  <h2 className="section-title">Моё первое приложение</h2>
                  <div className="cards-grid">
                    <Card name="⚛️ React компонент" description="Переиспользуемые строительные блоки" />
                    <Card name="🎨 JSX разметка" description="Пишем HTML внутри JavaScript" />
                    <Card name="🚀 Быстрая работа" description="Виртуальный DOM для скорости" />
                    <Card name="📦 Модульность" description="Код легко поддерживать" />
                  </div>
                </div>
              </section>
            </>
          } />
          
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />
        </Routes>

        {/* Футер */}
        <footer className="footer">
          <div className="container">
            <p>© 2026 Моё первое React приложение | Сделано с ❤️</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;