import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { logService } from '../services/logService';

export default function MainLayout({ children }) {
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const fetchActive = async () => {
      try {
        const res = await logService.getActive();
        setActiveCount(res.data?.count || 0);
      } catch { /* silent */ }
    };
    fetchActive();
    const id = setInterval(fetchActive, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <Navbar activeCount={activeCount} />
        <main className="page-body">
          {children}
        </main>
      </div>
    </div>
  );
}
