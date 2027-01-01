import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {

    return (
        <div>
            <section className="bg-gradient-to-br from-[#1e3a5f] to-blue-600 text-white py-20 px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Запись к врачу — просто и
                    удобно</h1>
                <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
                    Выбирайте услуги, находите врачей и записывайтесь на приём онлайн — без очередей и лишних звонков.
                </p>
                <div className="flex gap-3 justify-center flex-wrap">
                    <Link to="/services"
                       className="bg-white text-blue-600 px-7 py-3.5 rounded-xl text-base font-semibold hover:bg-gray-50 transition-transform hover:-translate-y-0.5">Смотреть
                        услуги</Link>
                    <Link to="/register"
                       className="bg-transparent text-white border-2 border-white/40 px-7 py-3.5 rounded-xl text-base font-semibold hover:border-white hover:bg-white/8 transition-transform hover:-translate-y-0.5">Создать
                        аккаунт</Link>
                </div>
            </section>

            <div class="max-w-5xl -mt-10 mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-5 pb-6">
                <div
                    class="bg-white rounded-xl shadow-lg p-7 text-center hover:-translate-y-1 hover:shadow-xl transition-all">
                    <div class="text-3xl mb-3">📋</div>
                    <h3 class="text-lg font-semibold mb-2">Онлайн-запись</h3>
                    <p class="text-sm text-gray-500 leading-relaxed">Записывайтесь к нужному врачу на удобное время в
                        несколько кликов</p>
                </div>
                <div
                    class="bg-white rounded-xl shadow-lg p-7 text-center hover:-translate-y-1 hover:shadow-xl transition-all">
                    <div class="text-3xl mb-3">👨‍⚕️</div>
                    <h3 class="text-lg font-semibold mb-2">Проверенные врачи</h3>
                    <p class="text-sm text-gray-500 leading-relaxed">Специалисты с подтверждённой квалификацией и опытом
                        работы</p>
                </div>
                <div
                    class="bg-white rounded-xl shadow-lg p-7 text-center hover:-translate-y-1 hover:shadow-xl transition-all">
                    <div class="text-3xl mb-3">📱</div>
                    <h3 class="text-lg font-semibold mb-2">Личный кабинет</h3>
                    <p class="text-sm text-gray-500 leading-relaxed">Отслеживайте свои записи, историю приёмов и
                        результаты обследований</p>
                </div>
            </div>

            <div class="max-w-5xl mx-auto px-6 w-full mt-12 mb-16">
                <h2 class="text-2xl font-bold mb-6 text-center">Разделы системы</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link to="/services"
                       class="flex items-center gap-3.5 p-5 bg-white rounded-xl shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all text-gray-900 no-underline">
                        <div
                            class="w-11 h-11 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xl flex-shrink-0">🩺
                        </div>
                        <span class="text-base font-semibold">Услуги</span>
                    </Link>
                    <Link to="/doctors"
                       class="flex items-center gap-3.5 p-5 bg-white rounded-xl shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all text-gray-900 no-underline">
                        <div
                            class="w-11 h-11 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xl flex-shrink-0">👨‍⚕️
                        </div>
                        <span class="text-base font-semibold">Врачи</span>
                    </Link>
                    <Link to="/visits"
                       class="flex items-center gap-3.5 p-5 bg-white rounded-xl shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all text-gray-900 no-underline">
                        <div
                            class="w-11 h-11 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xl flex-shrink-0">📅
                        </div>
                        <span class="text-base font-semibold">Мои записи</span>
                    </Link>
                    <Link to="/visits-new"
                       class="flex items-center gap-3.5 p-5 bg-white rounded-xl shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all text-gray-900 no-underline">
                        <div
                            class="w-11 h-11 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xl flex-shrink-0">➕
                        </div>
                        <span class="text-base font-semibold">Новая запись</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}