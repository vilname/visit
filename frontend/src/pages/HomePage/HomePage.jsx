import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {

    return (
        <div>
            <section class="hero">
                <h1 class="hero__title">Запись к врачу — просто и удобно</h1>
                <p class="hero__desc">
                Выбирайте услуги, находите врачей и записывайтесь на приём онлайн — без очередей и лишних звонков.
                </p>
                <div class="hero__actions">
                <Link to="/services" class="hero__btn hero__btn--primary">Смотреть услуги</Link>
                <Link to="/register" class="hero__btn hero__btn--outline">Создать аккаунт</Link>
                </div>
            </section>


            <div class="features">
                <div class="feature-card">
                    <div class="feature-card__icon">📋</div>
                    <h3 class="feature-card__title">Онлайн-запись</h3>
                    <p class="feature-card__desc">Записывайтесь к нужному врачу на удобное время в несколько кликов</p>
                </div>
                <div class="feature-card">
                    <div class="feature-card__icon">👨‍⚕️</div>
                    <h3 class="feature-card__title">Проверенные врачи</h3>
                    <p class="feature-card__desc">Специалисты с подтверждённой квалификацией и опытом работы</p>
                </div>
                <div class="feature-card">
                    <div class="feature-card__icon">📱</div>
                    <h3 class="feature-card__title">Личный кабинет</h3>
                    <p class="feature-card__desc">Отслеживайте свои записи, историю приёмов и результаты обследований</p>
                </div>
            </div>

            
            <div class="quick-links">
                <h2 class="quick-links__title">Разделы системы</h2>
                <div class="quick-links__grid">
                <Link to="/services" class="quick-link">
                    <div class="quick-link__icon">🩺</div>
                    <span class="quick-link__text">Услуги</span>
                </Link>
                <Link to="/doctors" class="quick-link">
                    <div class="quick-link__icon">👨‍⚕️</div>
                    <span class="quick-link__text">Врачи</span>
                </Link>
                <Link to="/visits" class="quick-link">
                    <div class="quick-link__icon">📅</div>
                    <span class="quick-link__text">Мои записи</span>
                </Link>
                <Link to="/visits-new" class="quick-link">
                    <div class="quick-link__icon">➕</div>
                    <span class="quick-link__text">Новая запись</span>
                </Link>
                </div>
            </div>
        </div>
    );
}