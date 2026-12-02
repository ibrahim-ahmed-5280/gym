/**
 * main.jsx — the application entry point.
 *
 * Here we wrap <App /> with every "global" provider:
 *  - StrictMode       : React dev checks (effects run twice in dev to surface bugs)
 *  - BrowserRouter    : enables React Router (clean URLs without page refreshes)
 *  - AuthProvider     : demo authentication state shared through Context
 *  - FitnessProvider  : favourites, bookings, goals & progress shared through Context
 *  - MotionConfig     : reducedMotion="user" makes every animation respect the OS setting
 *  - Toaster          : toast notifications (react-hot-toast)
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'react-hot-toast'

// Self-hosted fonts (no render-blocking request to a third-party font CDN)
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow-condensed/800.css'
import '@fontsource-variable/inter'
import './index.css'

import App from './App.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import FitnessProvider from './context/FitnessProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <FitnessProvider>
          <MotionConfig reducedMotion="user">
            <App />
            <Toaster
              position="bottom-right"
              gutter={10}
              toastOptions={{
                duration: 3200,
                style: {
                  background: '#1C1C1C',
                  color: '#FFFFFF',
                  border: '1px solid #2B2B2B',
                  borderRadius: '2px',
                  fontSize: '14px',
                  padding: '12px 14px',
                },
                success: { iconTheme: { primary: '#D7FA00', secondary: '#0A0A0A' } },
                error: { iconTheme: { primary: '#EF4444', secondary: '#FFFFFF' } },
              }}
            />
          </MotionConfig>
        </FitnessProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
