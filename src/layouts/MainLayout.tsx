import { Outlet } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'

export function MainLayout() {
  return (
    <div className="app-shell">
      <PageHeader title="Кинопоиск Lite" badgeText="mock-данные" />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="page-footer">
        <span>Кинопоиск Lite · Лабораторная работа №3</span>
        <span>Навигация: React Router (BrowserRouter, Routes, Route, Outlet)</span>
      </footer>
    </div>
  )
}
