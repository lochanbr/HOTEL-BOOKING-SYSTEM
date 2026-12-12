import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import HomePage from './pages/HomePage.jsx'
import UtilityPage from './pages/UtilityPage.jsx'

const ExplorePage = lazy(() => import('./pages/ExplorePage.jsx'))
const HotelDetailPage = lazy(() => import('./pages/HotelDetailPage.jsx'))
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'))
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage.jsx'))
const BookingPage = lazy(() => import('./pages/BookingPage.jsx'))
const BookingPaymentPage = lazy(() => import('./pages/BookingPaymentPage.jsx'))
const BookingConfirmationPage = lazy(() => import('./pages/BookingConfirmationPage.jsx'))
const AccountProfilePage = lazy(() => import('./pages/AccountProfilePage.jsx'))
const AccountBookingsPage = lazy(() => import('./pages/AccountBookingsPage.jsx'))
const AccountBookingDetailPage = lazy(() => import('./pages/AccountBookingDetailPage.jsx'))

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<main className="route-loading" role="status">Loading StayEase...</main>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/hotel/:hotelId" element={<HotelDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/signup" element={<Navigate to="/register" replace />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/booking" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
            <Route path="/booking/payment" element={<ProtectedRoute><BookingPaymentPage /></ProtectedRoute>} />
            <Route path="/booking/confirmation/:bookingId" element={<BookingConfirmationPage />} />
            <Route path="/account/profile" element={<ProtectedRoute><AccountProfilePage /></ProtectedRoute>} />
            <Route path="/account/bookings" element={<ProtectedRoute><AccountBookingsPage /></ProtectedRoute>} />
            <Route path="/account/bookings/:bookingId" element={<ProtectedRoute><AccountBookingDetailPage /></ProtectedRoute>} />
            <Route path="*" element={<UtilityPage type="not-found" />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
