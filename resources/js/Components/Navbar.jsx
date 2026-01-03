import React from 'react';

export default function Navbar() {
    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
                Dashboard Area
            </h2>
            <div className="flex items-center">
                <span className="text-gray-600">User Profile</span>
            </div>
        </header>
    );
}
