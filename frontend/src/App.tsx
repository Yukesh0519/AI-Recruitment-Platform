import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import LandingPage from "./pages/LandingPage"

import Login from "./pages/Login"

import CandidateRegister from "./pages/CandidateRegister"

import CandidateDashboard from "./pages/CandidateDashboard"

import RecruiterDashboard from "./pages/RecruiterDashboard"

import UploadResume from "./pages/UploadResume"

import RecruiterChat from "./pages/RecruiterChat"

import SearchPage from "./pages/Search"

import JobMatch from "./pages/JobMatch"

import MainLayout from "./layouts/MainLayout"

import RoleProtectedRoute from "./components/RoleProtectedRoute"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LANDING PAGE */}

        <Route
          path="/"
          element={<LandingPage />}
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* CANDIDATE REGISTER */}

        <Route
          path="/candidate-register"
          element={<CandidateRegister />}
        />

        {/* ===================================== */}
        {/* CANDIDATE ROUTES */}
        {/* ===================================== */}

        <Route
          path="/candidate-dashboard"
          element={

            <RoleProtectedRoute
              allowedRole="candidate"
            >

              <MainLayout>

                <CandidateDashboard />

              </MainLayout>

            </RoleProtectedRoute>
          }
        />

        <Route
          path="/upload"
          element={

            <RoleProtectedRoute
              allowedRole="candidate"
            >

              <MainLayout>

                <UploadResume />

              </MainLayout>

            </RoleProtectedRoute>
          }
        />

        {/* ===================================== */}
        {/* RECRUITER ROUTES */}
        {/* ===================================== */}

        <Route
          path="/recruiter-dashboard"
          element={

            <RoleProtectedRoute
              allowedRole="recruiter"
            >

              <MainLayout>

                <RecruiterDashboard />

              </MainLayout>

            </RoleProtectedRoute>
          }
        />

        <Route
          path="/search"
          element={

            <RoleProtectedRoute
              allowedRole="recruiter"
            >

              <MainLayout>

                <SearchPage />

              </MainLayout>

            </RoleProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={

            <RoleProtectedRoute
              allowedRole="recruiter"
            >

              <MainLayout>

                <RecruiterChat />

              </MainLayout>

            </RoleProtectedRoute>
          }
        />

        <Route
          path="/job-match"
          element={

            <RoleProtectedRoute
              allowedRole="recruiter"
            >

              <MainLayout>

                <JobMatch />

              </MainLayout>

            </RoleProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App