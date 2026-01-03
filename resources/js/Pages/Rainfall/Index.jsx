import React, { useState, useEffect } from 'react'; // Tambah useState
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function RainfallIndex({ rainfalls }) {
    // 1. State untuk Filter Tanggal
    // Kita set default kosong dulu
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // Auto refresh (biarkan seperti sebelumnya)
    useEffect(() => {
        const intervalId = setInterval(() => {
            router.reload({ only: ['rainfalls'], preserveScroll: true });
        }, 30000);
        return () => clearInterval(intervalId);
    }, []);

    // 2. Logic URL Download Dinamis
    // Jika tanggal diisi, URL jadi: /rainfall/export?start_date=2023-01-01&end_date=2023-01-31
    const exportUrl = startDate && endDate
        ? `/rainfall/export?start_date=${startDate}&end_date=${endDate}`
        : `/rainfall/export`; // Kalau kosong, download semua

    return (
        <AppLayout>
            <Head title="Data Curah Hujan" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 border-b border-gray-200">

                            {/* --- HEADER: JUDUL, FILTER, TOMBOL --- */}
                            <div className="flex flex-col items-end justify-between gap-4 mb-6 md:flex-row">

                                {/* KIRI: Judul */}
                                <div className="w-full md:w-auto">
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Laporan Detail Curah Hujan
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Menampilkan 100 data terakhir di layar. Gunakan Export untuk data lengkap.
                                    </p>
                                </div>

                                {/* KANAN: Filter Tanggal & Tombol */}
                                <div className="flex flex-col items-end w-full gap-3 sm:flex-row md:w-auto">

                                    {/* Input Mulai */}
                                    <div className="flex flex-col">
                                        <label className="mb-1 text-xs font-semibold text-gray-600">Dari Tanggal</label>
                                        <input
                                            type="date"
                                            className="text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                        />
                                    </div>

                                    {/* Input Sampai */}
                                    <div className="flex flex-col">
                                        <label className="mb-1 text-xs font-semibold text-gray-600">Sampai Tanggal</label>
                                        <input
                                            type="date"
                                            className="text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                        />
                                    </div>

                                    {/* Tombol Export */}
                                    <a
                                        href={exportUrl}
                                        target="_blank"
                                        className={`inline-flex items-center px-4 py-2.5 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest transition ease-in-out duration-150 shadow-sm
                                            ${(!startDate || !endDate) ? 'bg-gray-500 hover:bg-gray-600' : 'bg-green-600 hover:bg-green-700'}
                                        `}
                                    >
                                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>

                                        {(!startDate || !endDate) ? 'Export Semua' : 'Export Filter'}
                                    </a>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full text-sm text-left whitespace-nowrap">
                                    <thead className="tracking-wider uppercase border-b-2 border-gray-200 bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 font-semibold text-gray-600">Waktu (WITA)</th>
                                            <th className="px-6 py-3 font-semibold text-center text-gray-600">Event ID</th>
                                            <th className="px-6 py-3 font-semibold text-center text-gray-600">Cycle</th>
                                            <th className="px-6 py-3 font-bold text-right text-blue-600">Curah Hujan</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {rainfalls.map((data) => (
                                            <tr key={data.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-gray-700">
                                                    {/* Panggil langsung data matang dari Controller */}
                                                    {data.waktu_fix}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                                        #{data.event_id}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">{data.cycle}</td>
                                                <td className="px-6 py-4 font-bold text-right text-blue-600">
                                                    {data.rainfall} mm
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
