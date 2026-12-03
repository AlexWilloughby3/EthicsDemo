import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ListingPage from './pages/ListingPage'
import AbstractPage from './pages/AbstractPage'
import ReaderPage from './pages/ReaderPage'
import GuidelinesPage from './pages/GuidelinesPage'
import ReportPage from './pages/ReportPage'
import InfographicPage from './pages/InfographicPage'
import NotFound from './pages/NotFound'

// The lifecycle page was merged into /guidelines; keep old links (and their #section) working.
function LifecycleRedirect() {
  const { hash } = useLocation()
  return <Navigate replace to={`/guidelines${hash || '#lifecycle'}`} />
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="list" element={<ListingPage />} />
          <Route path="list/:category" element={<ListingPage />} />
          <Route path="abs/:id" element={<AbstractPage />} />
          <Route path="html/:id" element={<ReaderPage />} />
          <Route path="guidelines" element={<GuidelinesPage />} />
          <Route path="lifecycle" element={<LifecycleRedirect />} />
          <Route path="funding" element={<InfographicPage name="funding" />} />
          <Route path="implications" element={<InfographicPage name="implications" />} />
          <Route path="about" element={<ReportPage name="about" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
