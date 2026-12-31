import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(true);
    const [isAuth, setIsAuth] = useState(Boolean(localStorage.getItem('token')));
    const navigate = useNavigate();
    const location = useLocation();
    const toggleMenu = () => setMenuOpen((prev) => !prev);

    useEffect(() => {
        const token = localStorage.getItem('token');
        console.log('token', token);

        setIsAuth(Boolean(localStorage.getItem('token')));
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsAuth(false);
        navigate('/login');
    }

    return (
        <header class="mhs-header">
        <div class="mhs-header__inner">
            <Link to="/" class="mhs-header__brand">
                <svg class="mhs-header__logo" width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="28" height="28" rx="6" fill="var(--accent)"/>
                    <path d="M14 7v14M7 14h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
                <span class="mhs-header__name">Visit</span>
            </Link>

            <button 
                class="mhs-header__burger" 
                aria-label="Меню" 
                onclick="{toggleMenu}"
                >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav 
                className={`mhs-header__nav ${menuOpen ? 'mhs-header__nav--open' : ''}`}
                >
                <NavLink to="/services" class="mhs-header__link">Услуги</NavLink>
                <NavLink to="/doctors" class="mhs-header__link">Врачи</NavLink>
                <NavLink to="/visits" class="mhs-header__link">Мои записи</NavLink>
                <NavLink to="/lk" class="mhs-header__link">Личный кабинет</NavLink>
            </nav>

            <div class="mhs-header__actions">
                {isAuth ? (
                    <button
                        className="mhs-header__action-btn"
                        onClick={handleLogout}
                    >
                        Выход
                    </button>  
                ) : (
                    <>
                        <Link to="/login" className="mhs-header__action-btn">Войти</Link>
                        <Link to="/register" className="mhs-header__action-btn mhs-header__action-btn--accent">Регистрация</Link>
                    </>
                )}
            </div>
        </div>
        </header>
    );
}