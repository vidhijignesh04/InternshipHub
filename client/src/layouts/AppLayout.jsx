import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'

function AppLayout() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            border: '1px solid #e6eaf1',
            borderRadius: '12px',
            color: '#17233c',
            fontSize: '14px',
          },
        }}
      />
    </div>
  )
}

export default AppLayout
