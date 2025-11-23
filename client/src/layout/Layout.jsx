import AppSidebar from '@/components/AppSidebar';
import Footer from '@/components/Footer';
import TopBar from '@/components/TopBar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { memo } from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div>
      <SidebarProvider>
        <TopBar/>
        <AppSidebar/>
      <main className='w-full'>
        <div className='w-full min-h-[calc(100vh-45px)]'>
          <Outlet/>
        </div>
       <Footer/>
      </main>
      </SidebarProvider>
    </div>
  );
};

export default memo(Layout);