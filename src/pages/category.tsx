import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import CategoriesNav from '../components/CategoriesNav';
import Footer from '../components/Footer';
import beatsImage from '../assets/BitCategory.jpg';
import melodyImage from '../assets/MelodyCategory.jpg';
import drumImage from '../assets/DrumPartyCategory.jpg';
import loopsImage from '../assets/LoopsCategory.jpg';
import textImage from '../assets/TextCategory.jpg';
import mixImage from '../assets/MixCategory.jpg';
import remixImage from '../assets/RemixCategory.jpg';
import coverImage from '../assets/AlbumCover.jpg';

const categories: Record<string, { title: string; description: string; image: string; cards: string[] }> = {
  beat: { title: 'Биты', description: 'Основа, вокруг которой рождается твой следующий трек.', image: beatsImage, cards: ['Trap & Hip-hop', 'R&B и Soul', 'Electronic'] },
  Melody: { title: 'Мелодии', description: 'Найди мелодическую идею и преврати её в свою историю.', image: melodyImage, cards: ['Piano moods', 'Ambient loops', 'Synth ideas'] },
  DrumParty: { title: 'Драм-партии', description: 'Грув, который задаёт движение всей композиции.', image: drumImage, cards: ['Live drums', '808 & bounce', 'Breaks'] },
  Loops: { title: 'Лупы', description: 'Готовые музыкальные фрагменты для быстрого старта.', image: loopsImage, cards: ['One shots', 'Vocal chops', 'Textures'] },
  Text: { title: 'Тексты', description: 'Слова и идеи, которые находят свою музыку.', image: textImage, cards: ['Куплеты', 'Припевы', 'Совместное написание'] },
  Mix: { title: 'Сведение', description: 'Собери детали в цельный, выразительный звук.', image: mixImage, cards: ['Вокал', 'Мастеринг', 'Продакшн'] },
  Remix: { title: 'Ремиксы', description: 'Переосмысли знакомый трек и добавь свой почерк.', image: remixImage, cards: ['Club edits', 'Flip challenge', 'New versions'] },
  TrackCover: { title: 'Обложки', description: 'Визуальный образ, с которого начинается знакомство с релизом.', image: coverImage, cards: ['Single artwork', 'Cover design', 'Visual identity'] }
};

function CategoryPage() {
  const { category = '' } = useParams();
  const item = categories[category];

  return (
    <>
      <Header />
      <CategoriesNav />
      <main className="container category-landing">
        {item ? (
          <>
            <section className="category-landing-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(10, 11, 15, .86), rgba(10, 11, 15, .12)), url("${item.image}")` }}>
              <p className="eyebrow">BEATEX CATALOGUE</p>
              <h1>{item.title}</h1>
              <p>{item.description}</p>
              <a className="btn btn-light rounded-pill px-4 py-3" href="/join">Найти коллаборацию <span aria-hidden="true">↗</span></a>
            </section>
            <section className="category-landing-grid">
              {item.cards.map((card, index) => (
                <article className="category-landing-card" key={card}>
                  <img src={item.image} alt="" loading="lazy" style={{ objectPosition: `${30 + index * 20}% center` }} />
                  <div><span>0{index + 1} / BEATEX</span><h2>{card}</h2></div>
                </article>
              ))}
            </section>
          </>
        ) : (
          <section className="profile-empty-state"><p className="eyebrow">BEATEX CATALOGUE</p><h1>Раздел скоро появится</h1><a href="/home" className="btn btn-dark rounded-pill px-4">На главную</a></section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default CategoryPage;
