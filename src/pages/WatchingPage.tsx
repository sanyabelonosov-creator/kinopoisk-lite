import { Link } from 'react-router-dom'

export function WatchingPage() {
  return (
    <section className="page-stub">
      <h1>Смотрю сейчас</h1>
      <p>
        Раздел для фильмов и сериалов, которые находятся в процессе просмотра.
      </p>
      <div className="stub-card">
        <p><strong>Назначение страницы:</strong></p>
        <ul>
          <li>Отображение текущих картин в активном просмотре</li>
          <li>Быстрый перевод в раздел «Просмотрено» после завершения</li>
          <li>Возможность добавить личную заметку</li>
        </ul>
      </div>
      <Link to="/" className="back-link">← Вернуться на главную</Link>
    </section>
  )
}
