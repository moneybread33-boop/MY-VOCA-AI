
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen max-w-lg mx-auto bg-white shadow-xl relative">
      <header className="sticky top-0 z-50 bg-indigo-600 text-white p-4 flex items-center justify-between shadow-md">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <i className="fas fa-book-open"></i>
          <span>나만의 단어장</span>
        </Link>
        <div className="flex gap-4">
          <Link to="/" className={`text-xl ${location.pathname === '/' ? 'text-white' : 'text-indigo-200'}`}>
            <i className="fas fa-home"></i>
          </Link>
          <Link to="/capture" className={`text-xl ${location.pathname === '/capture' ? 'text-white' : 'text-indigo-200'}`}>
            <i className="fas fa-camera"></i>
          </Link>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      {/* Persistent Bottom Bar for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white border-t border-slate-100 flex justify-around p-3 z-50">
        <Link to="/" className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-600">
          <i className="fas fa-list text-lg"></i>
          <span className="text-[10px] font-medium">목록</span>
        </Link>
        <Link to="/capture" className="flex flex-col items-center gap-1 -mt-8 bg-indigo-600 text-white w-14 h-14 rounded-full justify-center shadow-lg hover:bg-indigo-700">
          <i className="fas fa-plus text-xl"></i>
        </Link>
        <Link to="/stats" className="flex flex-col items-center gap-1 text-slate-500 hover:text-indigo-600">
          <i className="fas fa-chart-pie text-lg"></i>
          <span className="text-[10px] font-medium">통계</span>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;
