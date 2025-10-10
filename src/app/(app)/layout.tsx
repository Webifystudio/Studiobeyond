
'use server';

import Footer from '@/components/footer';
import Header from '@/components/header';
import Sidebar from '@/components/sidebar';
import MaintenancePage from '@/components/maintenance-page';
import { getMaintenanceStatus } from '@/lib/firebase/status';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const maintenanceStatus = await getMaintenanceStatus();
  
  const isMaintenanceMode = () => {
    if (!maintenanceStatus) return false;
    if (maintenanceStatus.isEnabled) return true;
    if (maintenanceStatus.scheduledAt) {
      try {
        // Ensure scheduledAt is a valid object with toDate method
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

  if (isMaintenanceMode()) {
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
