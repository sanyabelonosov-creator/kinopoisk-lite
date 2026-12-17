interface PageHeaderProps {
  title: string
  badgeText: string
}

export function PageHeader({ title, badgeText }: PageHeaderProps) {
  const [brandMain, brandAccent] = title.split(' ')

  return (
    <header className="page-header">
      <div className="brand">
        <div className="brand-icon" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <polygon points="7,4 20,12 7,20" fill="#ffffff" />
          </svg>
        </div>
        <span>
          {brandMain}{' '}
          {brandAccent && <span className="brand-accent">{brandAccent}</span>}
        </span>
      </div>

      <nav className="nav-links" aria-label="Разделы коллекции">
        <span className="nav-item active">Коллекция</span>
        <span className="nav-item">Просмотрено</span>
        <span className="nav-item">Смотрю</span>
        <span className="nav-item">В планах</span>
      </nav>

      <span className="mock-badge">{badgeText}</span>
    </header>
  )
}
