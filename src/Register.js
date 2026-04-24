// src/Register.js
import { useState } from 'react';
import './Register.css';

function Register() {
  // Создаём состояния для полей формы
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Валидация формы
  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Имя обязательно для заполнения';
    }
    if (!email.trim()) {
      newErrors.email = 'Email обязателен для заполнения';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Введите корректный email';
    }
    return newErrors;
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setErrors({});
    } else {
      setErrors(newErrors);
      setSubmitted(false);
    }
  };

  // Обработчик изменения имени
  const handleNameChange = (e) => {
    setName(e.target.value);
    setSubmitted(false);
  };

  // Обработчик изменения email
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setSubmitted(false);
  };

  // Сброс формы
  const handleReset = () => {
    setName('');
    setEmail('');
    setSubmitted(false);
    setErrors({});
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>📝 Регистрация</h2>
        <p className="subtitle">Присоединяйтесь к нашему React-сообществу</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Имя:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={handleNameChange}
              placeholder="Введите ваше имя"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="example@mail.com"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              Зарегистрироваться
            </button>
            <button type="button" onClick={handleReset} className="reset-btn">
              Очистить
            </button>
          </div>
        </form>

        {/* Условный вывод данных после отправки */}
        {submitted && (
          <div className="success-message">
            <h3>✅ Регистрация успешна!</h3>
            <p>Привет, <strong>{name}</strong>!</p>
            <p>Твой email: <strong>{email}</strong></p>
            <p className="thanks">Спасибо за регистрацию! 🎉</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Register;