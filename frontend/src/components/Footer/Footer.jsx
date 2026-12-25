import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {

    return (
        <footer class="mhs-footer">
        <div class="mhs-footer__inner">
            <div class="mhs-footer__col">
            <Link to="/" class="mhs-footer__brand">
                <svg class="mhs-footer__logo" width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="28" height="28" rx="6" fill="var(--accent)"/>
                <path d="M14 7v14M7 14h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
                <span class="mhs-footer__name">Visit</span>
            </Link>
            <p class="mhs-footer__desc">
                Медицинская информационная система для удобного управления записями к врачам и просмотра услуг.
            </p>
            </div>

            <div class="mhs-footer__col">
                <h4 class="mhs-footer__heading">Навигация</h4>
                <Link to="/services" class="mhs-footer__link">Услуги</Link>
                <Link to="/doctors" class="mhs-footer__link">Врачи</Link>
                <Link to="/visits" class="mhs-footer__link">Мои записи</Link>
                <Link to="/lk" class="mhs-footer__link">Личный кабинет</Link>
            </div>

            <div class="mhs-footer__col">
            <h4 class="mhs-footer__heading">Контакты</h4>
            <span class="mhs-footer__text">📞 +7 (800) 123-45-67</span>
            <span class="mhs-footer__text">✉️ info@visit-mis.ru</span>
            <span class="mhs-footer__text">📍 Москва, ул. Примерная, 1</span>
            </div>
        </div>

        <div class="mhs-footer__bottom">
            <span>© 2026 Visit MIS. Все права защищены.</span>
        </div>
        </footer>
    );
}