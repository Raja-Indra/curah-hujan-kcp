import React from 'react';
import Navbar from '@/Components/Navbar';   // Kita buat nanti
import Sidebar from '@/Components/Sidebar'; // Kita buat nanti
import Footer from '@/Components/Footer';   // Kita buat nanti

export default function AppLayout({ children }) {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar (Kiri) */}
            <Sidebar />

            <div className="flex flex-col flex-1 overflow-hidden">
                {/* Navbar (Atas) */}
                <Navbar />

                {/* Main Content (Body) */}
                <main className="flex-1 p-6 overflow-x-hidden overflow-y-auto bg-gray-200">
                    {children}
                </main>

                {/* Footer (Bawah) */}
                <Footer />
            </div>
        </div>
    );
}
