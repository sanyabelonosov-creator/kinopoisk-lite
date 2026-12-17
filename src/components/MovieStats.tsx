interface MovieStatsProps {
  total: number
  watched: number
  watching: number
  planned: number
  averageRating: string
}

export function MovieStats({
  total,
  watched,
  watching,
  planned,
  averageRating,
}: MovieStatsProps) {
  return (
    <section className="stats-grid" aria-label="Статистика коллекции">
      <div className="stat-card">
        <div className="stat-label">Всего в коллекции</div>
        <div className="stat-value">{total}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Просмотрено</div>
        <div className="stat-value stat-green">{watched}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Смотрю / В планах</div>
        <div className="stat-value stat-blue">
          {watching} / {planned}
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Средняя оценка</div>
        <div className="stat-value stat-orange">{averageRating} / 10</div>
      </div>
    </section>
  )
}
