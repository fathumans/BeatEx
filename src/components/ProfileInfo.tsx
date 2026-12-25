import { Link } from 'react-router-dom';
import { User } from '../services/authService';
import beatsImage from '../assets/BitCategory.jpg';
import melodyImage from '../assets/MelodyCategory.jpg';
import mixImage from '../assets/MixCategory.jpg';
import coverImage from '../assets/AlbumCover.jpg';

const directions = [
  { title: 'Биты', note: 'Найди свой звук', image: beatsImage, href: '/beat' },
  { title: 'Мелодии', note: 'Начни с идеи', image: melodyImage, href: '/Melody' },
  { title: 'Сведение', note: 'Доведи трек до формы', image: mixImage, href: '/Mix' },
  { title: 'Обложки', note: 'Создай первое впечатление', image: coverImage, href: '/TrackCover' }
];

function ProfileInfo({ user }: { user: User }) {
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
    : 'Недавно';

  return (
    <div className="container profile-content">
      <section className="profile-about-card">
        <div className="profile-section-heading">
          <div>
            <p className="eyebrow">ABOUT THE ARTIST</p>
            <h2>О создателе</h2>
          </div>
          <span className="profile-member-since">На BeatEx с {memberSince}</span>
        </div>
        <p className="profile-bio">
          {user.bio?.trim() || 'Автор пока не добавил описание. Здесь скоро появятся его музыка, интересы и идеи для совместных проектов.'}
        </p>
        <div className="profile-tags">
          <span>Музыка</span>
          <span>Коллаборации</span>
          <span>Новые идеи</span>
        </div>
      </section>

      <section className="profile-discover-section">
        <div className="profile-section-heading">
          <div>
            <p className="eyebrow">EXPLORE BEATEX</p>
            <h2>Найди своё направление</h2>
          </div>
          <Link to="/home" className="profile-text-link">Вся площадка <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="profile-direction-grid">
          {directions.map((direction, index) => (
            <Link className={`profile-direction-card profile-direction-card-${index + 1}`} to={direction.href} key={direction.title}>
              <img src={direction.image} alt="" loading="lazy" />
              <span className="profile-direction-copy">
                <strong>{direction.title}</strong>
                <small>{direction.note}</small>
              </span>
              <span className="profile-direction-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProfileInfo;
