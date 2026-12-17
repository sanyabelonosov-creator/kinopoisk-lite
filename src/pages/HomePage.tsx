import { useEffect, useState } from 'react'
import { getMoviesMock, type MovieItem } from '../mocks/moviesMock'
import { PageHeader } from '../components/PageHeader'
import { MovieStats } from '../components/MovieStats'
import { MovieList } from '../components/MovieList'

export function HomePage() {
  const [movies, setMovies] = useState<MovieItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isActive = true

    getMoviesMock().then((data) => {
      if (!isActive) return
      setMovies(data)
      setIsLoading(false)
    })

    return () => {
      isActive = false
    }
  }, [])

  const watchedCount = movies.filter((m) => m.status === 'watched').length
  const watchingCount = movies.filter((m) => m.status === 'watching').length
  const plannedCount = movies.filter((m) => m.status === 'planned').length

  const ratedMovies = movies.filter((m) => m.rating !== null)
  const averageRating =
    ratedMovies.length > 0
      ? (
          ratedMovies.reduce((sum, m) => sum + (m.rating ?? 0), 0) /
          ratedMovies.length
        ).toFixed(1)
      : '—'

  return (
    <div className="app-shell">
      <PageHeader title="Кинопоиск Lite" badgeText="mock-данные" />

      <main className="main-content">
        <section className="hero">
          <h1>Личная коллекция фильмов</h1>
          <p>
            Учёт просмотренных картин, ваших оценок и актуального статуса
            просмотра
          </p>
        </section>

        {isLoading ? (
          <p className="loading-state">Загрузка...</p>
        ) : (
          <>
            <MovieStats
              total={movies.length}
              watched={watchedCount}
              watching={watchingCount}
              planned={plannedCount}
              averageRating={averageRating}
            />
            <MovieList movies={movies} />
          </>
        )}
      </main>

      <footer className="page-footer">
        <span>Кинопоиск Lite · Лабораторная работа №2</span>
        <span>Источник: src/mocks/moviesMock.ts (Promise + setTimeout)</span>
      </footer>
    </div>
  )
}
