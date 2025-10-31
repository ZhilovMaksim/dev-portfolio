'use client';

import { useState } from 'react';
import Link from 'next/link';
import ContactModal from './ContactModal';

export default function Navbar() {
    const [mobileMenu, setMobileMenu] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <nav className="sticky top-0 bg-white shadow-md z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <Link href="/" className="flex items-center text-xl font-bold text-green-600">
                            DevPortfolio
                        </Link>

                        {/* Desktop */}
                        <div className="hidden md:flex items-center space-x-8">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                            >
                                Связаться
                            </button>
                        </div>

                        {/* Mobile */}
                        <button
                            onClick={() => setMobileMenu(!mobileMenu)}
                            className="md:hidden flex items-center"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={mobileMenu ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenu && (
                        <div className="md:hidden bg-white border-t">
                            <button
                                onClick={() => {
                                    setIsModalOpen(true);
                                    setMobileMenu(false);
                                }}
                                className="block w-full text-left px-4 py-3 bg-green-600 text-white hover:bg-green-700 transition"
                            >
                                Связаться
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            {/* Модалка — общая для всех */}
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}