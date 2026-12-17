import { Link, useParams } from 'react-router-dom'
import { mockMovies } from '../mocks/moviesMock'

export function MovieDetailsPage() {
  const { id } = useParams()
  const movie = mockMovies.find((item) => String(item.id) === id)

  return (
    <section className="page-stub">
      <h1>{movie ? movie.title : `Фильм #${id}`}</h1>
      <p>
        Страница подробной информации о выбранном фильме, его статусе просмотра
        и личной оценке.
      </p>
      <div className="stub-card">
        {movie ? (
          <ul>
            <li><strong>Год:</strong> {movie.year}</li>
            <li><strong>Жанр:</strong> {movie.genre}</li>
            <li><strong>Режиссёр:</strong> {movie.director}</li>
            <li><strong>Продолжительность:</strong> {movie.duration} мин</li>
            <li>
              <strong>Личная оценка:</strong>{' '}
              {movie.rating !== null ? `★ ${movie.rating.toFixed(1)}` : 'Без оценки'}
            </li>
          </ul>
        ) : (
          <p>Фильм с идентификатором {id} не найден в mock-коллекции.</p>
        )}
      </div>
      <Link to="/" className="back-link">← Вернуться на главную</Link>
    </section>
  )
}
