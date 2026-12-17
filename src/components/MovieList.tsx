import type { MovieItem } from '../mocks/moviesMock'
import { MovieCard } from './MovieCard'

interface MovieListProps {
  movies: MovieItem[]
}

export function MovieList({ movies }: MovieListProps) {
  return (
    <section aria-labelledby="movies-heading">
      <h2 id="movies-heading" className="section-title">
        Фильмы в вашей коллекции
      </h2>
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  )
}
