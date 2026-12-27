function Header() {
  return (
    <header className="header">

      <div className="logo">
        <span className="logo-icon">B</span>

        <span className="logo-text">
          BORODA
        </span>
      </div>

      <nav className="nav-links">

        <div className="nav-item">
          <a href="#">Услуги</a>
        </div>

        <div className="nav-item">
          <a href="#">Мастера</a>
        </div>

        <div className="nav-item active">
          <a href="#calendar">Календарь</a>
        </div>

        <div className="nav-item">
          <a href="#contacts">Контакты</a>
        </div>

      </nav>

      <a href="#calendar" className="booking-button">
        Записаться
      </a>

    </header>
  );
}

export default Header;