function Footer() {
  return (
    <footer className="footer" id="contacts">

      <div className="footer-content">

        <div className="footer-brand">

          <span className="footer-icon">B</span>

          <div>
            <div className="footer-name">
              BORODA
            </div>

            <div className="footer-description">
              МУЖСКАЯ ПАРИКМАХЕРСКАЯ
            </div>
          </div>

        </div>

        <div className="footer-column">
          <h3>НАВИГАЦИЯ</h3>

          <a href="#">Услуги</a>
          <a href="#">Мастера</a>
          <a href="#calendar">Календарь</a>
        </div>

        <div className="footer-column">
          <h3>КОНТАКТЫ</h3>

          <span>+7 (900) 000-00-00</span>
          <span>Ежедневно: 10:00–21:00</span>
        </div>

        <div className="footer-column">
          <h3>МЫ В СЕТИ</h3>

          <a href="#">Telegram</a>
          <a href="#">ВКонтакте</a>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 BORODA. Все права защищены.</span>
        <span>Место, где создают стиль.</span>
      </div>

    </footer>
  );
}

export default Footer;