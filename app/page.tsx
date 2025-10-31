'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Zap, BarChart3, Handshake, X, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import ContactModal from '../components/ContactModal'

export default function Home() {
  /* ===== Модальное окно ===== */
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // Инициализация EmailJS (один раз при загрузке)
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
      console.log('EmailJS initialized with Public Key:', process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.substring(0, 10) + '...');
    } else {
      console.error('EmailJS Public Key missing! Check .env.local');
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация ключей
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('Missing EmailJS config:', { serviceId: !!serviceId, templateId: !!templateId, publicKey: !!publicKey });
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      const params = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        date: new Date().toLocaleString('ru-RU'),
      };

      console.log('Sending EmailJS request with params:', params); // Лог для дебага

      const result = await emailjs.send(serviceId, templateId, params, publicKey);

      console.log('EmailJS success:', result); // Лог успеха

      setStatus('success');
      setTimeout(() => {
        setIsModalOpen(false);
        setFormData({ name: '', email: '', phone: '', message: '' });
        setStatus('idle');
      }, 2000);
    } catch (error) {
      console.error('EmailJS error details:', error); // Полный лог ошибки
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
      <main className="min-h-screen bg-white">
        {/* ===== Hero ===== */}
        <section className="bg-gradient-to-r from-green-50 to-white py-20 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Fullstack-разработчик для <span className="text-green-600">стартапов</span>
            </h1>
            <p className="text-lg mb-8 text-gray-700">
              Создаю сайты, которые продают: e-com, услуги.
            </p>
          </div>
        </section>

        {/* ===== Почему ко мне обращаются? ===== */}
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800"
          >
            Почему ко мне обращаются?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* 1 */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 text-center group"
            >
              <div className="mx-auto mb-4 p-3 bg-green-50 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-green-100 transition">
                <Smartphone className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Удобно с телефона</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                80% покупателей смотрят с телефона. Сайт работает как приложение: быстро открывается, легко листать товары, купить в 1 клик — без зума и глюков.
              </p>
              <div className="text-sm text-green-600 font-medium">+40% заказов с мобильных</div>
            </motion.div>

            {/* 2 */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 text-center group"
            >
              <div className="mx-auto mb-4 p-3 bg-green-50 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-green-100 transition">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Готово за 1-2 недели</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Не ждём месяцами. Сайт с каталогом, оплатой и отзывами — за 7-14 дней. Показываю прогресс каждую неделю. Запускаем — и сразу продажи.
              </p>
              <div className="text-sm text-green-600 font-medium">Договорная цена</div>
            </motion.div>

            {/* 3 */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 text-center group"
            >
              <div className="mx-auto mb-4 p-3 bg-green-50 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-green-100 transition">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Сайт окупается за 1-2 месяца</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Клиенты находят вас в Google бесплатно: +500-2000 человек в месяц. Покупают чаще — 5-15% (вместо 1-2% в сторис). Плюс оплата онлайн, напоминания о корзине.
              </p>
            </motion.div>

            {/* 4 */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 text-center group"
            >
              <div className="mx-auto mb-4 p-3 bg-green-50 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-green-100 transition">
                <Handshake className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Помогаю расти бизнесу</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Не просто сайт — стратегия: смотрю ваш Instagram, предлагаю, как привлекать клиентов из поиска. Поддержка бесплатно.
              </p>
              <div className="text-sm text-green-600 font-medium">50+ магазинов, все довольны</div>
            </motion.div>
          </div>

          {/* ===== Кнопка "Связаться" ===== */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-center mt-12"
          >
            <button
                onClick={() => setIsModalOpen(true)}
                className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-lg"
            >
              Связаться со мной
            </button>
          </motion.div>
        </section>

        {/* ===== МОДАЛЬНОЕ ОКНО ===== */}
        <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </main>
  );
}