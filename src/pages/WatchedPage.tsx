import { Link } from 'react-router-dom'

export function WatchedPage() {
  return (
    <section className="page-stub">
      <h1>Просмотренные фильмы</h1>
      <p>
        Раздел для хранения завершённых просмотров и выставленных личных оценок.
      </p>
      <div className="stub-card">
        <p><strong>Назначение страницы:</strong></p>
        <ul>
          <li>Список фильмов со статусом «Просмотрено»</li>
          <li>Отображение и редактирование личной оценки (1–10)</li>
          <li>Сортировка по году выпуска и рейтингу</li>
        </ul>
      </div>
      <Link to="/" className="back-link">← Вернуться на главную</Link>
    </section>
  )
}
