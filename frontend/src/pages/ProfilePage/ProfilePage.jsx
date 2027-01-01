import { Link } from 'react-router-dom';
import './ProfilePage.css';

export default function ProfilePage() {

    return (
        <div className="max-w-3xl mx-auto px-6 py-8 flex-1">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-3xl font-bold">Личный кабинет</h1>
            </div>

            <nav className="flex flex-wrap gap-2 mb-6">
                <Link to="/lk"
                   className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium">Профиль</Link>
                <Link to="/visits"
                   className="px-4 py-2 rounded-lg bg-white text-gray-900 text-sm font-medium border border-gray-200 hover:bg-gray-50 transition-colors">Мои
                    записи</Link>
                <Link to="visits-new"
                   className="px-4 py-2 rounded-lg bg-white text-gray-900 text-sm font-medium border border-gray-200 hover:bg-gray-50 transition-colors">Новая
                    запись</Link>
                <Link to="/doctors"
                   className="px-4 py-2 rounded-lg bg-white text-gray-900 text-sm font-medium border border-gray-200 hover:bg-gray-50 transition-colors">Врачи</Link>
                <Link to="/services"
                   className="px-4 py-2 rounded-lg bg-white text-gray-900 text-sm font-medium border border-gray-200 hover:bg-gray-50 transition-colors">Услуги</Link>
            </nav>

            <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Информация о пользователе</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">ID</span>
                        <span className="text-base font-medium">1</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span
                            className="text-xs font-medium text-gray-500 uppercase tracking-wider">Имя пользователя</span>
                        <span className="text-base font-medium">alexander_sm</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Роль</span>
                        <span className="inline-flex items-center gap-1.5">
            <span
                className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-900">ROLE_USER</span>
          </span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</span>
                        <span className="inline-flex items-center gap-1.5">
            <span
                className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">Активен</span>
          </span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span
                            className="text-xs font-medium text-gray-500 uppercase tracking-wider">Дата регистрации</span>
                        <span className="text-base font-medium">24.12.2026</span>
                    </div>
                </div>
            </div>
        </div>
    );
}