import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from './Toast';
import FloatingContactButtons from './FloatingContactButtons';
import ScrollProgress from './animations/ScrollProgress';
import FloatingBackground from './animations/FloatingBackground';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isAdmin = pathname.startsWith('/admin') && pathname !== '/admin/login';

  return (
    <div className="min-h-screen flex flex-col selection:bg-accent selection:text-white">
      {!isAdmin && <ScrollProgress />}
      {!isAdmin && <FloatingBackground />}
      {!isAdmin && <Navbar />}
      <main className="flex-grow">
        <Outlet />
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <FloatingContactButtons />}
      <Toast />
    </div>
  );
}
