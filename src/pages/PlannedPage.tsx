import { Link } from 'react-router-dom'

export function PlannedPage() {
  return (
    <section className="page-stub">
      <h1>В планах к просмотру</h1>
      <p>
        Отложенные картины, которые пользователь планирует посмотреть позже.
      </p>
      <div className="stub-card">
        <p><strong>Назначение страницы:</strong></p>
        <ul>
          <li>Список фильмов со статусом «В планах»</li>
          <li>Перенос в «Смотрю сейчас» или «Просмотрено»</li>
          <li>Подборка рекомендаций и приоритетов</li>
        </ul>
      </div>
      <Link to="/" className="back-link">← Вернуться на главную</Link>
    </section>
  )
}
