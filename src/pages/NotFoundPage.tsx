import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="not-found-code">404</div>
      <h1>Страница не найдена</h1>
      <p>
        По указанному адресу ничего нет. Проверьте адресную строку или вернитесь
        на главную страницу коллекции.
      </p>
      <Link to="/" className="back-link">На главную</Link>
    </section>
  )
}
