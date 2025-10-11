'use client';

import Footer from '@/components/footer';
import Header from '@/components/header';
import MaintenancePage from '@/components/maintenance-page';
import Sidebar from '@/components/sidebar';
import { getMaintenanceStatus } from '@/lib/firebase/status';
import { useEffect, useState } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      const maintenanceStatus = await getMaintenanceStatus();
      
      const isMaintenanceMode = () => {
        if (!maintenanceStatus) return false;
        if (maintenanceStatus.isEnabled) return true;
        if (maintenanceStatus.scheduledAt) {
          try {
            if (maintenanceStatus.scheduledAt && typeof maintenanceStatus.scheduledAt.toDate === 'function') {
              const scheduledTime = maintenanceStatus.scheduledAt.toDate();
              return new Date() >= scheduledTime;
            }
          } catch (error) {
            console.error("Error converting Firestore Timestamp:", error);
            return false;
          }
        }
        return false;
      };

      setIsMaintenance(isMaintenanceMode());
      setLoading(false);
    };

    checkStatus();
  }, []);

  if (loading) {
    // You can return a loading spinner here if you want
    return null;
  }

  if (isMaintenance) {
    return <MaintenancePage />;
  }
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 flex">
        <Sidebar />
        <main className="flex-grow p-4 md:p-6 lg:p-8">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
