import { Link } from 'react-router-dom'
import type { MovieItem } from '../mocks/moviesMock'
import { StatusBadge } from './StatusBadge'

interface MovieCardProps {
  movie: MovieItem
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card-link">
      <article className="movie-card">
        <div className={`movie-poster ${movie.posterClass}`} aria-hidden="true">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.8"
          >
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <line x1="7" y1="4" x2="7" y2="20" />
            <line x1="17" y1="4" x2="17" y2="20" />
          </svg>
          <span className="poster-year">{movie.year}</span>
        </div>

        <div className="movie-info">
          <div>
            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-meta">
              {movie.genre} · {movie.duration} мин
            </p>
            <p className="movie-director">{movie.director}</p>
          </div>

          <div className="movie-bottom">
            <StatusBadge status={movie.status} />
            {movie.rating !== null ? (
              <span className="movie-rating">★ {movie.rating.toFixed(1)}</span>
            ) : (
              <span className="movie-rating empty">Без оценки</span>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}
