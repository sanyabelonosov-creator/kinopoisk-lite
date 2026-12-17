import { NavLink } from 'react-router-dom'

interface PageHeaderProps {
  title: string
  badgeText: string
}

export function PageHeader({ title, badgeText }: PageHeaderProps) {
  const [brandMain, brandAccent] = title.split(' ')

  return (
    <header className="page-header">
      <NavLink to="/" className="brand" end>
        <div className="brand-icon" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <polygon points="7,4 20,12 7,20" fill="#ffffff" />
          </svg>
        </div>
        <span>
          {brandMain}{' '}
          {brandAccent && <span className="brand-accent">{brandAccent}</span>}
        </span>
      </NavLink>

      <nav className="nav-links" aria-label="Разделы коллекции">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          Коллекция
        </NavLink>
        <NavLink
          to="/watched"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          Просмотрено
        </NavLink>
        <NavLink
          to="/watching"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          Смотрю
        </NavLink>
        <NavLink
          to="/planned"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          В планах
        </NavLink>
      </nav>

      <span className="mock-badge">{badgeText}</span>
    </header>
  )
}
