import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function Sidebar() {
    // 1. Mengambil URL saat ini dari browser (disediakan oleh Inertia)
    const { url } = usePage();

    return (
        <aside className="flex-shrink-0 hidden w-64 bg-white border-r md:block">
            <div className="flex items-center justify-center h-16 text-xl font-bold text-indigo-600 border-b">
                Curah Hujan KCP
            </div>

            <nav className="px-4 mt-5 space-y-2">
                {/* 1. Menu Dashboard */}
                <SidebarLink
                    href="/dashboard"
                    active={url.startsWith('/dashboard')}
                >
                    Dashboard
                </SidebarLink>

                {/* 2. Menu Baru: Data Hujan */}
                <SidebarLink
                    href="/rainfall"
                    active={url.startsWith('/rainfall')}
                >
                    Data Hujan
                </SidebarLink>
            </nav>
        </aside>
    );
}

// 2. Komponen Kecil untuk Link Sidebar (Agar kodingan di atas lebih rapi)
function SidebarLink({ href, active, children }) {
    return (
        <Link
            href={href}
            className={`block px-4 py-2 rounded-md transition duration-150 ease-in-out ${
                active
                    ? 'bg-indigo-500 text-white shadow-md'  // Style JIKA menu Aktif (Biru, teks Putih)
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900' // Style JIKA Tidak Aktif
            }`}
        >
            {children}
        </Link>
    );
}
