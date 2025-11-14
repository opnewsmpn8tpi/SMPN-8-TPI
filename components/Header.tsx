import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl shadow-md border border-gray-200">
      <div className="flex justify-center items-center gap-4 mb-2">
        <img src="https://ik.imagekit.io/uki6638/logo_SMP8-removebg-preview.png?updatedAt=1760016943797" alt="Logo SMPN 8 Tanjungpinang" className="h-20 w-auto" />
        <div className="text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
              Buku Tamu Digital
            </h1>
            <p className="text-md md:text-lg text-gray-600 font-medium">
              SMP Negeri 8 Tanjungpinang
            </p>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-2">
        Jalan Sutan Syahrir No. 57 Tanjungpinang-Kepri
      </p>
    </header>
  );
};

export default Header;