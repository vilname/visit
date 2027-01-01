import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {

    return (
        <footer className="bg-slate-800 text-slate-300 mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
                <div>
                    <Link to="/" className="flex items-center gap-2 text-slate-100 mb-3">
                        <svg className="w-6 h-6 flex-shrink-0" width="24" height="24" viewBox="0 0 28 28" fill="none"
                             xmlns="http://www.w3.org/2000/svg">
                            <rect width="28" height="28" rx="6" fill="#3b82f6"/>
                            <path d="M14 7v14M7 14h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
                        </svg>
                        <span className="text-lg font-bold">Visit</span>
                    </Link>
                    <p className="text-sm leading-relaxed text-slate-400">
                        Медицинская информационная система для удобного управления записями к врачам и просмотра услуг.
                    </p>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-4">Навигация</h4>
                    <Link to="/services"
                       className="block text-sm text-slate-400 hover:text-slate-100 transition-colors py-1">Услуги</Link>
                    <Link to="/doctors"
                       className="block text-sm text-slate-400 hover:text-slate-100 transition-colors py-1">Врачи</Link>
                    <Link to="/visits"
                       className="block text-sm text-slate-400 hover:text-slate-100 transition-colors py-1">Мои
                        записи</Link>
                    <Link to="/lk"
                       className="block text-sm text-slate-400 hover:text-slate-100 transition-colors py-1">Личный
                        кабинет</Link>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-4">Контакты</h4>
                    <span className="block text-sm py-1">📞 +7 (800) 123-45-67</span>
                    <span className="block text-sm py-1">✉️ info@visit-mis.ru</span>
                    <span className="block text-sm py-1">📍 Москва, ул. Примерная, 1</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-4 border-t border-slate-700 text-xs text-slate-500">
                <span>© 2026 Visit MIS. Все права защищены.</span>
            </div>
        </footer>
    );
}