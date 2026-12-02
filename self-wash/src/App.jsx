import './App.css'

export default function App() {
  const address = 'поселок Октябрьской фабрики, 23'
  const yandexMapUrl = `https://yandex.ru{encodeURIComponent(address)}&z=16`
  const yandexNavUrl = `https://yandex.ru{encodeURIComponent(address)}`

  const prices = [
    { name: 'Вода', price: '45 ₽ / мин' },
    { name: 'Вода + пена', price: '80 ₽ / мин' },
    { name: 'Пена', price: ' 85₽ / мин' },
    { name: 'Осмос', price: '50 ₽ / мин' },
    { name: 'Воздух', price: '15 ₽ / мин' },
    { name: 'Пауза', price: '5 ₽ / мин' },
    // { name: 'Пылесос', price: '0 ₽ / мин' },
    { name: 'Бесплатная пауза', price: '180 сек' },
  ]

  return (
    <div className="page">
      <header>
        <div className="status">● Работаем 24/7</div>
        <h1>Мой Сам 24</h1>
        <p>Автомойка самообслуживания. Оплата картой, наличными и по СБП.</p>
      </header>

      {/* Секция с адресом */}
      <div className="section">
        <h2>Адрес</h2>
        <p className="address-text">📍 {address}</p>
        <p>Режим работы: круглосуточно, без выходных</p>
      </div>

      <section className="section">
        <h2>Цены</h2>
        <ul className="price-list">
          {prices.map((item, index) => (
            <li key={index} className="price-item">
              <span>{item.name}</span>
              <span className="price-val">{item.price}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="section">
        <p className="address-text">
          Мы находимся по адресу: поселок Октябрьской фабрики, 23. Открыть в
          Яндекс.Картах:{' '}
          <a
            href="https://yandex.ru/maps/-/CXwiiU59"
            target="_blank"
            rel="noreferrer"
          >
            https://yandex.ru/maps/-/CXwiiU59
          </a>
        </p>
      </div>

      <footer>© {new Date().getFullYear()} Мой Сам 24</footer>
    </div>
  )
}
