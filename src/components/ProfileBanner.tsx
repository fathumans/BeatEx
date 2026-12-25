import { User } from '../services/authService';
import defaultAvatar from '../assets/AritistAvatar.png';
import defaultBanner from '../assets/BitBanner.webp';

type ProfileBannerProps = {
  user: User;
  isOwnProfile: boolean;
  onEdit: () => void;
  onContact: () => void;
};

function usableImage(value: string | undefined, fallback: string) {
  return value && !value.startsWith('/src/assets/') ? value : fallback;
}

function ProfileBanner({ user, isOwnProfile, onEdit, onContact }: ProfileBannerProps) {
  const avatar = usableImage(user.avatarUrl, defaultAvatar);
  const banner = usableImage(user.bannerUrl, defaultBanner);

  return (
    <section className="profile-hero container" aria-label={`Профиль ${user.displayName || user.username}`}>
      <div className="profile-hero-cover" style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 8, 12, .82), rgba(7, 8, 12, .18)), url("${banner}")` }}>
        <div className="profile-hero-content">
          <img className="profile-avatar" src={avatar} alt={`Аватар ${user.displayName || user.username}`} />
          <div className="profile-title-block">
            <span className="profile-kicker">BEATEX CREATOR</span>
            <h1>{user.displayName || user.username}</h1>
            <p>@{user.username}</p>
          </div>
          <div className="profile-hero-actions">
            {isOwnProfile ? (
              <button type="button" className="btn profile-edit-button" onClick={onEdit}>
                <span aria-hidden="true">✎</span> Редактировать профиль
              </button>
            ) : (
              <button type="button" className="btn profile-contact-button" onClick={onContact}>
                Связаться с автором
              </button>
            )}
          </div>
        </div>
        <div className="profile-hero-decoration" aria-hidden="true">♫</div>
      </div>
    </section>
  );
}

export default ProfileBanner;
