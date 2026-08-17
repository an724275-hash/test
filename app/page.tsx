const nav = ["Магазины", "Еда", "Досуг", "Акции", "События", "О ТЦ"];
export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <div className="topbar">
          <a className="brand" href="#top">
            <span className="brandMark">М</span>
            <span>
              МАРКОС <b>МОЛЛ</b>
            </span>
          </a>
          <nav>
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </nav>
          <a className="routeLink" href="#route">
            <span>⌖</span> Как добраться
          </a>
          <button className="menu" aria-label="Открыть меню">
            ☰
          </button>
        </div>
        <div className="heroContent">
          <p className="eyebrow">Торговый центр в сердце города</p>
          <h1>
            Хороший день
            <br />
            начинается <i>здесь</i>
          </h1>
          <p className="lead">
            Покупки, любимые вкусы и развлечения
            <br />
            для всей семьи — в одном месте.
          </p>
          <div className="heroActions">
            <a className="primary" href="#магазины">
              Смотреть магазины <span>↗</span>
            </a>
            <a className="secondary" href="#route">
              Построить маршрут
            </a>
          </div>
        </div>
        <div className="heroMeta">
          <div>
            <span>Сегодня открыты</span>
            <strong>10:00 — 22:00</strong>
          </div>
          <div className="scrollHint">
            <span>Листайте вниз</span>
            <b>↓</b>
          </div>
        </div>
      </section>
      <section className="intro" id="магазины">
        <div>
          <p className="sectionIndex">01 — НАЙДИТЕ СВОЁ</p>
          <h2>
            Всё, что нужно
            <br />
            для <em>хорошего дня</em>
          </h2>
        </div>
        <p className="introText">
          Маркос Молл — это пространство для покупок, встреч и отдыха. Выберите,
          чем хочется заняться сегодня.
        </p>
      </section>
      <section className="categoryGrid">
        <article className="categoryCard shops">
          <span>Более 50 мест</span>
          <h3>Магазины</h3>
          <p>Одежда, красота, товары для дома и полезные услуги</p>
          <a href="#">
            Смотреть все <b>↗</b>
          </a>
        </article>
        <article className="categoryCard food" id="еда">
          <span>7 кафе и ресторанов</span>
          <h3>Вкусная еда</h3>
          <p>От утреннего кофе до большого семейного ужина</p>
          <a href="#">
            Выбрать место <b>↗</b>
          </a>
        </article>
        <article className="categoryCard fun" id="досуг">
          <span>Для детей и взрослых</span>
          <h3>Досуг</h3>
          <p>Кино, боулинг, караоке и яркие впечатления</p>
          <a href="#">
            Чем заняться <b>↗</b>
          </a>
        </article>
      </section>
      <section className="promoSection" id="акции">
        <div className="sectionHead">
          <div>
            <p className="sectionIndex light">02 — СЕЙЧАС В МАРКОС МОЛЛ</p>
            <h2>
              Поводы <em>заглянуть</em>
            </h2>
          </div>
          <a href="#">
            Все акции <span>↗</span>
          </a>
        </div>
        <div className="promoGrid">
          <article className="promo mainPromo">
            <div className="promoVisual">
              <b>−30%</b>
              <small>
                НА ЛЕТНЮЮ
                <br />
                КОЛЛЕКЦИЮ
              </small>
            </div>
            <div className="promoInfo">
              <p>МОДА · ДО 31 АВГУСТА</p>
              <h3>Лето продолжается</h3>
              <span>Специальные цены на яркие образы сезона</span>
            </div>
          </article>
          <article className="promo coffeePromo">
            <div className="coffeeArt">☕</div>
            <div className="promoInfo">
              <p>МОЛИНАРИ · КАЖДЫЙ БУДНИЙ ДЕНЬ</p>
              <h3>Утро начинается с кофе</h3>
              <span>Второй напиток в подарок до 12:00</span>
            </div>
          </article>
          <article className="promo kidsPromo">
            <div className="kidsArt">
              <span>●</span>
              <span>●</span>
              <b>FUN!</b>
            </div>
            <div className="promoInfo">
              <p>РАЗВЛЕЧЕНИЯ · ВЕСЬ АВГУСТ</p>
              <h3>Больше радости детям</h3>
              <span>−20% на семейные билеты по будням</span>
            </div>
          </article>
        </div>
      </section>
      <section className="foodSection">
        <div className="foodCopy">
          <p className="sectionIndex">03 — ВКУСЫ МАРКОС МОЛЛ</p>
          <h2>
            От быстрого перекуса
            <br />
            до <em>особого ужина</em>
          </h2>
          <p>
            Знакомые блюда и новые вкусы. Место найдётся и для делового обеда, и
            для встречи с друзьями.
          </p>
          <a className="darkButton" href="#">
            Все кафе и рестораны <span>↗</span>
          </a>
        </div>
        <div className="foodNames">
          <div>
            <b>01</b>
            <span>Чайхона</span>
            <small>Ресторан</small>
          </div>
          <div>
            <b>02</b>
            <span>ЛяПури</span>
            <small>Грузинская кухня</small>
          </div>
          <div>
            <b>03</b>
            <span>Додо Пицца</span>
            <small>Пиццерия</small>
          </div>
          <div>
            <b>04</b>
            <span>Молинари</span>
            <small>Кофейня</small>
          </div>
          <div>
            <b>05</b>
            <span>Sushi Osaka</span>
            <small>Японская кухня</small>
          </div>
        </div>
      </section>
      <section className="eventSection" id="события">
        <div className="eventDate">
          <b>24</b>
          <span>
            АВГ
            <br />
            СУББОТА
          </span>
        </div>
        <div className="eventCopy">
          <p className="sectionIndex light">БЛИЖАЙШЕЕ СОБЫТИЕ</p>
          <h2>
            Семейный фестиваль
            <br />
            <em>«Лето вместе»</em>
          </h2>
          <p>Музыка, мастер-классы и игры для всей семьи. Вход свободный.</p>
          <a href="#">
            Подробнее о событии <span>↗</span>
          </a>
        </div>
        <div className="eventOrb">
          <span>12:00</span>
          <small>
            Центральный
            <br />
            атриум
          </small>
        </div>
      </section>
      <section className="routeSection" id="route">
        <div className="routeMap">
          <div className="mapGrid"></div>
          <div className="mapPin">М</div>
          <div className="mapLabel">
            МАРКОС МОЛЛ<small>Вы здесь</small>
          </div>
        </div>
        <div className="routeCopy">
          <p className="sectionIndex">04 — КАК ДОБРАТЬСЯ</p>
          <h2>
            Всегда
            <br />
            <em>по пути</em>
          </h2>
          <p className="address">
            Москва
            <br />
            Алтуфьевское шоссе, 70к1
          </p>
          <div className="transport">
            <span>🚇 Метро</span>
            <span>🚗 Автомобиль</span>
            <span>🚌 Автобус</span>
          </div>
          <a
            className="darkButton"
            href="https://yandex.ru/maps"
            target="_blank"
          >
            Построить маршрут <span>↗</span>
          </a>
        </div>
      </section>
      <section className="tenant">
        <p>Пространство для вашего бизнеса</p>
        <h2>
          Станьте частью
          <br />
          <em>Маркос Молл</em>
        </h2>
        <a href="#">
          Узнать об аренде <span>↗</span>
        </a>
      </section>
      <footer>
        <a className="brand footerBrand" href="#top">
          <span className="brandMark">М</span>
          <span>
            МАРКОС <b>МОЛЛ</b>
          </span>
        </a>
        <div>
          <b>Посетителям</b>
          <a href="#магазины">Магазины</a>
          <a href="#еда">Еда</a>
          <a href="#досуг">Досуг</a>
          <a href="#акции">Акции</a>
        </div>
        <div>
          <b>Информация</b>
          <a href="#">О ТЦ</a>
          <a href="#route">Как добраться</a>
          <a href="#">Контакты</a>
          <a href="#">Арендаторам</a>
        </div>
        <div className="footerTime">
          <span>Ежедневно</span>
          <strong>10:00 — 22:00</strong>
          <small>© 2026 Маркос Молл</small>
        </div>
      </footer>
    </main>
  );
}
