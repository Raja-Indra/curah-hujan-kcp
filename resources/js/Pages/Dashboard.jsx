import React, { useEffect } from 'react'; // 1. Import useEffect
import { Head, router } from '@inertiajs/react'; // 2. Pastikan import router ada
import AppLayout from '@/Layouts/AppLayout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ summary, chartData, activeFilter }) {

    // --- FITUR AUTO REFRESH (POLLING) ---
    useEffect(() => {
        // Set timer untuk reload data setiap 60 detik (60000 ms)
        const intervalId = setInterval(() => {
            router.reload({
                // Hanya ambil data yang mungkin berubah (Hemat Bandwidth)
                only: ['summary', 'chartData'],
                preserveScroll: true, // Jangan scroll ke atas saat reload
                preserveState: true   // Jangan reset filter yang sedang aktif
            });
        }, 60000); // <-- Ganti angka ini jika ingin lebih cepat/lambat

        // Bersihkan timer saat pindah halaman (PENTING agar tidak memory leak)
        return () => clearInterval(intervalId);
    }, []);
    
    // Fungsi untuk ganti filter (Reload halaman dengan parameter baru)
    const handleFilterChange = (filterType) => {
        router.get('/dashboard', { filter: filterType }, {
            preserveState: true,
            preserveScroll: true
        });
    };

    return (
        <AppLayout>
            <Head title="Dashboard Monitoring" />

            <div className="py-12">
                <div className="mx-auto space-y-6 max-w-7xl sm:px-6 lg:px-8">

                    {/* 1. KARTU STATISTIK (SAMA SEPERTI SEBELUMNYA) */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className={`p-6 rounded-lg shadow-sm text-white ${summary.status === 'HUJAN' ? 'bg-red-500' : 'bg-green-500'}`}>
                            <div className="text-lg font-semibold opacity-75">Status Site Kintap</div>
                            <div className="mt-2 text-4xl font-bold">{summary.status}</div>
                            <div className="mt-2 text-sm opacity-90">
                                {summary.status === 'HUJAN' ? 'Waspada licin.' : 'Aman beroperasi.'}
                            </div>
                        </div>

                        <div className="p-6 bg-white border-l-4 border-blue-500 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 uppercase">Curah Hujan Hari Ini</div>
                            <div className="mt-2 text-4xl font-bold text-gray-800">
                                {summary.today.toFixed(1)} <span className="text-xl text-gray-500">mm</span>
                            </div>
                        </div>

                        <div className="p-6 bg-white border-l-4 border-purple-500 rounded-lg shadow-sm">
                            <div className="text-sm font-medium text-gray-500 uppercase">Jumlah Kejadian</div>
                            <div className="mt-2 text-4xl font-bold text-gray-800">
                                {summary.event_count} <span className="text-xl text-gray-500">kali</span>
                            </div>
                        </div>
                    </div>

                    {/* 2. BAGIAN GRAFIK DENGAN FILTER */}
                    <div className="p-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">

                        {/* Header Grafik & Tombol Filter */}
                        <div className="flex flex-col items-center justify-between mb-6 md:flex-row">
                            <h3 className="mb-4 text-lg font-bold text-gray-800 md:mb-0">
                                Grafik Tren Curah Hujan
                            </h3>

                            {/* Group Tombol Filter */}
                        <div className="inline-flex rounded-md shadow-sm" role="group">

                            {/* 1. Tombol DETAIL (Baru) */}
                            <FilterButton
                                label="Detail (5 Min)"
                                active={activeFilter === 'detail'}
                                onClick={() => handleFilterChange('detail')}
                                rounded="left"
                            />

                            {/* 2. Tombol Hari Ini (Ringkasan Jam) */}
                            <FilterButton
                                label="Per Jam"
                                active={activeFilter === 'today'}
                                onClick={() => handleFilterChange('today')}
                                rounded="none"
                            />

                            <FilterButton
                                label="Minggu Ini"
                                active={activeFilter === 'week'}
                                onClick={() => handleFilterChange('week')}
                                rounded="none"
                            />

                            <FilterButton
                                label="Bulan Ini"
                                active={activeFilter === 'month'}
                                onClick={() => handleFilterChange('month')}
                                rounded="right"
                            />
                        </div>
                        </div>

                        {/* Area Grafik */}
                        <div className="w-full h-80">
                            {chartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis
                                            dataKey="label"
                                            tick={{fontSize: 12}}
                                            interval={0} // Tampilkan semua label
                                        />
                                        <YAxis />
                                        <Tooltip
                                            formatter={(value) => [`${value.toFixed(1)} mm`, 'Curah Hujan']}
                                            contentStyle={{ borderRadius: '8px' }}
                                        />
                                        <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400 border-2 border-gray-200 border-dashed rounded">
                                    <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>
                                    <p>Tidak ada data hujan pada periode ini.</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}

// Komponen Tombol Kecil agar rapi
function FilterButton({ label, active, onClick, rounded }) {
    const baseClass = "px-4 py-2 text-sm font-medium border focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700";
    const activeClass = active ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700" : "bg-white text-gray-900 border-gray-200 hover:bg-gray-100 hover:text-blue-700";
    const roundedClass = rounded === 'left' ? 'rounded-l-lg' : (rounded === 'right' ? 'rounded-r-lg' : '');

    return (
        <button type="button" onClick={onClick} className={`${baseClass} ${activeClass} ${roundedClass}`}>
            {label}
        </button>
    );
}
