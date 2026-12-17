import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import { HomePage } from './pages/HomePage'
import { WatchedPage } from './pages/WatchedPage'
import { WatchingPage } from './pages/WatchingPage'
import { PlannedPage } from './pages/PlannedPage'
import { MovieDetailsPage } from './pages/MovieDetailsPage'
import { NotFoundPage } from './pages/NotFoundPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="watched" element={<WatchedPage />} />
          <Route path="watching" element={<WatchingPage />} />
          <Route path="planned" element={<PlannedPage />} />
          <Route path="movies/:id" element={<MovieDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
