import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'
import MainLayout from '../layouts/MainLayout.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

/**
 * ROUTE MAP
 * ------------------------------------------------------------------
 * Route-based code splitting: every page is loaded with React.lazy(),
 * so the browser only downloads the JavaScript for the page you visit.
 * The <Suspense> fallback lives inside each layout.
 *
 *  /                      MainLayout  (navbar + footer + page transitions)
 *   ├─ programs/:id       dynamic route  -> useParams()
 *   ├─ trainers/:id       dynamic route
 *   ├─ blog/:slug         dynamic route
 *   ├─ legal/:doc         dynamic route
 *   ├─ profile            protected (demo login required)
 *   └─ *                  custom 404
 *  /login, /register      AuthLayout
 *  /dashboard             protected + DashboardLayout with NESTED routes
 *   ├─ (index)            overview
 *   ├─ saved              saved exercises
 *   └─ sessions           booked sessions
 */

const Home = lazy(() => import('../pages/Home.jsx'))
const About = lazy(() => import('../pages/About.jsx'))
const Programs = lazy(() => import('../pages/Programs.jsx'))
const ProgramDetails = lazy(() => import('../pages/ProgramDetails.jsx'))
const Trainers = lazy(() => import('../pages/Trainers.jsx'))
const TrainerDetails = lazy(() => import('../pages/TrainerDetails.jsx'))
const Membership = lazy(() => import('../pages/Membership.jsx'))
const Workouts = lazy(() => import('../pages/Workouts.jsx'))
const BMICalculator = lazy(() => import('../pages/BMICalculator.jsx'))
const Booking = lazy(() => import('../pages/Booking.jsx'))
const Blog = lazy(() => import('../pages/Blog.jsx'))
const BlogDetails = lazy(() => import('../pages/BlogDetails.jsx'))
const Contact = lazy(() => import('../pages/Contact.jsx'))
const Login = lazy(() => import('../pages/Login.jsx'))
const Register = lazy(() => import('../pages/Register.jsx'))
const Profile = lazy(() => import('../pages/Profile.jsx'))
const ApiDemo = lazy(() => import('../pages/ApiDemo.jsx'))
const Legal = lazy(() => import('../pages/Legal.jsx'))
const NotFound = lazy(() => import('../pages/NotFound.jsx'))

const DashboardLayout = lazy(() => import('../layouts/DashboardLayout.jsx'))
const Dashboard = lazy(() => import('../pages/Dashboard.jsx'))
const DashboardSaved = lazy(() => import('../pages/dashboard/DashboardSaved.jsx'))
const DashboardSessions = lazy(() => import('../pages/dashboard/DashboardSessions.jsx'))

export default function AppRoutes() {
  return (
    // Top-level Suspense: a safety net for lazy layouts (e.g. DashboardLayout)
    <Suspense fallback={<LoadingSpinner fullPage label="Loading" />}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="programs" element={<Programs />} />
        <Route path="programs/:id" element={<ProgramDetails />} />
        <Route path="trainers" element={<Trainers />} />
        <Route path="trainers/:id" element={<TrainerDetails />} />
        <Route path="membership" element={<Membership />} />
        <Route path="workouts" element={<Workouts />} />
        <Route path="bmi-calculator" element={<BMICalculator />} />
        <Route path="booking" element={<Booking />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogDetails />} />
        <Route path="contact" element={<Contact />} />
        <Route path="api-demo" element={<ApiDemo />} />
        <Route path="legal/:doc" element={<Legal />} />

        {/* Protected demo route inside the main layout */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* Protected + nested routes: DashboardLayout renders an <Outlet /> */}
      <Route element={<ProtectedRoute />}>
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="saved" element={<DashboardSaved />} />
          <Route path="sessions" element={<DashboardSessions />} />
        </Route>
      </Route>
    </Routes>
    </Suspense>
  )
}
