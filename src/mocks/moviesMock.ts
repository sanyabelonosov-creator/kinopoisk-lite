export type WatchStatus = 'watched' | 'watching' | 'planned'

export interface MovieItem {
  id: number
  title: string
  year: number
  genre: string
  director: string
  duration: number
  rating: number | null
  status: WatchStatus
  posterClass: string
}

export const mockMovies: MovieItem[] = [
  {
    id: 1,
    title: 'Интерстеллар',
    year: 2014,
    genre: 'Фантастика',
    director: 'Кристофер Нолан',
    duration: 169,
    rating: 9.5,
    status: 'watched',
    posterClass: 'poster-blue',
  },
  {
    id: 2,
    title: 'Начало',
    year: 2010,
    genre: 'Триллер',
    director: 'Кристофер Нолан',
    duration: 148,
    rating: 8.8,
    status: 'watched',
    posterClass: 'poster-slate',
  },
  {
    id: 3,
    title: 'Дюна: Часть вторая',
    year: 2024,
    genre: 'Фантастика',
    director: 'Дени Вильнёв',
    duration: 166,
    rating: null,
    status: 'watching',
    posterClass: 'poster-orange',
  },
  {
    id: 4,
    title: 'Оппенгеймер',
    year: 2023,
    genre: 'Биография',
    director: 'Кристофер Нолан',
    duration: 180,
    rating: null,
    status: 'planned',
    posterClass: 'poster-crimson',
  },
  {
    id: 5,
    title: 'Побег из Шоушенка',
    year: 1994,
    genre: 'Драма',
    director: 'Фрэнк Дарабонт',
    duration: 142,
    rating: 8.7,
    status: 'watched',
    posterClass: 'poster-green',
  },
  {
    id: 6,
    title: 'Унесённые призраками',
    year: 2001,
    genre: 'Аниме',
    director: 'Хаяо Миядзаки',
    duration: 125,
    rating: null,
    status: 'planned',
    posterClass: 'poster-purple',
  },
]

export function getMoviesMock(): Promise<MovieItem[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockMovies.map((movie) => ({ ...movie })))
    }, 700)
  })
}
