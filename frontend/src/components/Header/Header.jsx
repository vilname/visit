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

        <header className="bg-white border-b border-gray-200 sticky top-0 z-100">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-8">
                <Link to="/" className="flex items-center gap-2.5 text-gray-900 flex-shrink-0">
                    <svg className="w-7 h-7 flex-shrink-0" width="28" height="28" viewBox="0 0 28 28" fill="none"
                         xmlns="http://www.w3.org/2000/svg">
                        <rect width="28" height="28" rx="6" fill="#3b82f6"/>
                        <path d="M14 7v14M7 14h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                    <span className="text-xl font-bold tracking-tight">Visit</span>
                </Link>

                <button className="md:hidden flex flex-col gap-1.5 bg-none border-none cursor-pointer p-1"
                        aria-label="Меню"
                        onClick="{toggleMenu}">
                    <span className="block w-5.5 h-0.5 bg-gray-900 rounded transition-transform duration-200"></span>
                    <span className="block w-5.5 h-0.5 bg-gray-900 rounded transition-opacity duration-200"></span>
                    <span className="block w-5.5 h-0.5 bg-gray-900 rounded transition-transform duration-200"></span>
                </button>

                <nav className="header-nav hidden md:flex items-center gap-1 flex-1">
                    <NavLink to="/services"
                       className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap">Услуги</NavLink>
                    <NavLink to="/doctors"
                       className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap">Врачи</NavLink>
                    <NavLink to="/visits"
                       className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap">Мои
                        записи</NavLink>
                    <NavLink to="/lk"
                       className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors whitespace-nowrap">Личный
                        кабинет</NavLink>
                </nav>

                <div className="header-actions hidden md:flex items-center gap-2 flex-shrink-0">
                    {isAuth ? (
                        <button
                            className="mhs-header__action-btn"
                            onClick={handleLogout}
                        >
                            Выход
                        </button>
                    ) : (
                        <>
                        <Link to="login.html"
                              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-900 border border-gray-200 bg-white hover:bg-gray-50 transition-colors whitespace-nowrap">Войти</Link>
                        <Link to="register.html"
                        className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-500 text-white border border-blue-500 hover:bg-blue-600 hover:border-blue-600 transition-colors whitespace-nowrap">Регистрация</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}