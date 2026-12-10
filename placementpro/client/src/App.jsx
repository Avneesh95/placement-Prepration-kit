import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './lib/theme';
import { AuthProvider, Protected } from './lib/auth';

// Eagerly loaded (always needed)
import Layout from './components/Layout';
import { Login, Register, Forgot } from './pages/Auth';

// Page-level lazy splits — each becomes its own JS chunk
const Dashboard     = lazy(() => import('./pages/Dashboard'));
const Companies     = lazy(() => import('./pages/Companies').then(m => ({ default: m.Companies })));
const CompanyDetail = lazy(() => import('./pages/Companies').then(m => ({ default: m.CompanyDetail })));
const Practice      = lazy(() => import('./pages/Practice'));
const Drill         = lazy(() => import('./pages/Drill'));
const Materials     = lazy(() => import('./pages/Materials'));
const AdventureMap  = lazy(() => import('./pages/AdventureMap'));
const Topic         = lazy(() => import('./pages/Topic'));
const CodingList    = lazy(() => import('./pages/Coding').then(m => ({ default: m.CodingList })));
const CodingProblem = lazy(() => import('./pages/Coding').then(m => ({ default: m.CodingProblem })));
const SqlList       = lazy(() => import('./pages/Sql').then(m => ({ default: m.SqlList })));
const SqlExercise   = lazy(() => import('./pages/Sql').then(m => ({ default: m.SqlExercise })));
const MockList      = lazy(() => import('./pages/Mocks').then(m => ({ default: m.MockList })));
const MockIntro     = lazy(() => import('./pages/Mocks').then(m => ({ default: m.MockIntro })));
const TestRunner    = lazy(() => import('./pages/TestRunner'));
const Result        = lazy(() => import('./pages/Result'));
const StudyPlan     = lazy(() => import('./pages/StudyPlan'));
const Faqs          = lazy(() => import('./pages/Faqs'));
const Profile       = lazy(() => import('./pages/Profile'));
const Admin         = lazy(() => import('./pages/Admin'));
const AdvancedPrep  = lazy(() => import('./pages/AdvancedPrep'));

/** Minimal inline page-transition skeleton */
function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
        <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce [animation-delay:-0.15s]" />
        <span className="h-2 w-2 rounded-full bg-blue-500 animate-bounce" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/login"           element={<Login />} />
            <Route path="/register"        element={<Register />} />
            <Route path="/forgot-password" element={<Forgot />} />
            <Route path="/attempt/:id"     element={<Protected><TestRunner /></Protected>} />

            <Route element={<Protected><Layout /></Protected>}>
              <Route index                        element={<Dashboard />} />
              <Route path="map"                   element={<AdventureMap />} />
              <Route path="companies"             element={<Companies />} />
              <Route path="companies/:slug"       element={<CompanyDetail />} />
              <Route path="drill"                 element={<Drill />} />
              <Route path="materials"             element={<Materials />} />
              <Route path="practice"              element={<Practice />} />
              <Route path="topics/:slug"          element={<Topic />} />
              <Route path="coding"                element={<CodingList />} />
              <Route path="coding/:id"            element={<CodingProblem />} />
              <Route path="sql"                   element={<SqlList />} />
              <Route path="sql/:id"               element={<SqlExercise />} />
              <Route path="mocks"                 element={<MockList />} />
              <Route path="mocks/:slug"           element={<MockIntro />} />
              <Route path="results/:id"           element={<Result />} />
              <Route path="plan"                  element={<StudyPlan />} />
              <Route path="faqs"                  element={<Faqs />} />
              <Route path="profile"               element={<Profile />} />
              <Route path="admin"                 element={<Admin />} />
              <Route path="advanced"              element={<AdvancedPrep />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </ThemeProvider>
  );
}
