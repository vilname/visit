import './ProfilePage.css';

export default function ProfilePage() {

    return (
        <div className="lk-page">
            <h1 className="lk-page__title">Личный кабинет</h1>

            <nav className="lk-page__nav">
                <a href="lk.html" className="lk-page__nav-link lk-page__nav-link--active">Профиль</a>
                <a href="visits.html" className="lk-page__nav-link">Мои записи</a>
                <a href="visits-new.html" className="lk-page__nav-link">Новая запись</a>
                <a href="doctors.html" className="lk-page__nav-link">Врачи</a>
                <a href="services.html" className="lk-page__nav-link">Услуги</a>
            </nav>

            <div className="lk-card">
                <h2 className="lk-card__title">Информация о пользователе</h2>
                <div className="lk-profile__grid">
                    <div className="lk-profile__item">
                        <span className="lk-profile__label">ID</span>
                        <span className="lk-profile__value">1</span>
                    </div>
                    <div className="lk-profile__item">
                        <span className="lk-profile__label">Имя пользователя</span>
                        <span className="lk-profile__value">alexander_sm</span>
                    </div>
                    <div className="lk-profile__item">
                        <span className="lk-profile__label">Роль</span>
                        <span className="lk-profile__value lk-profile__value--role">
                            <span className="lk-badge lk-badge--user">ROLE_USER</span>
                        </span>
                    </div>
                    <div className="lk-profile__item">
                        <span className="lk-profile__label">Статус</span>
                        <span className="lk-profile__value">
                            <span className="lk-badge" style={{background: 'var(--success-bg)', color: 'var(--success-text)'}}>Активен</span>
                        </span>
                    </div>
                    <div className="lk-profile__item">
                        <span className="lk-profile__label">Дата регистрации</span>
                        <span className="lk-profile__value">24.12.2026</span>
                    </div>
                </div>
            </div>
        </div>
    );
}