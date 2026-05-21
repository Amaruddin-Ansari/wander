import React from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'
import { Toast } from './Toast'
import { ErrorBoundary } from './ErrorBoundary'

export const Layout = () => {
  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        {/* Main page content area */}
        <main className="flex-grow pt-16">
          <Outlet />
        </main>
        
        <Footer />
        <ScrollToTop />
        <Toast />
      </div>
    </ErrorBoundary>
  )
}
