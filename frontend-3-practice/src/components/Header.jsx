function Header() {
  return (
    <header className="header">
      <a href="#" className="logo">
        <span className="logo-icon">B</span>
        <span className="logo-info">
          <span className="logo-text">BORODA</span>
          <span className="logo-description">
            МУЖСКАЯ ПАРИКМАХЕРСКАЯ
          </span>
        </span>
      </a>

      <nav className="nav-links">
        <a href="#services">Услуги</a>
        <a href="#masters">Мастера</a>
        <a href="#booking" className="active">Календарь</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <a href="#booking" className="booking-button">
        Записаться
      </a>
    </header>
  );
}

export default Header;