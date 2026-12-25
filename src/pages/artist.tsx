import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import CategoriesNav from '../components/CategoriesNav';
import Footer from '../components/Footer';
import ProfileBanner from '../components/ProfileBanner';
import ProfileInfo from '../components/ProfileInfo';
import ProfileEditor from '../components/ProfileEditor';
import ContactDialog from '../components/ContactDialog';
import { authService, User } from '../services/authService';

function Artist() {
  const { id } = useParams();
  const [profile, setProfile] = useState<User | null>(null);
  const [viewer, setViewer] = useState<User | null>(() => authService.getUser());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [contacting, setContacting] = useState(false);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      setLoading(true);
      setError('');
      const hasSession = authService.isAuthenticated();
      const currentUser = hasSession ? await authService.getMe() : null;
      if (!active) return;
      setViewer(currentUser);

      if (id) {
        try {
          const user = await authService.getProfile(id);
          if (active) setProfile(user);
        } catch (loadError) {
          if (active) {
            setProfile(null);
            setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить профиль.');
          }
        }
      } else if (currentUser) {
        setProfile(currentUser);
      } else {
        setProfile(null);
      }
      if (active) setLoading(false);
    };

    void loadProfile();
    return () => { active = false; };
  }, [id]);

  const isOwnProfile = Boolean(profile && viewer && String(profile.id) === String(viewer.id));

  const handleSaved = (user: User) => {
    setProfile(user);
    setViewer(user);
    setEditing(false);
  };

  return (
    <>
      <Header />
      <CategoriesNav />
      <main className="profile-page">
        {loading ? (
          <div className="container py-5 text-center" role="status">Загружаем профиль…</div>
        ) : profile ? (
          <>
            <ProfileBanner user={profile} isOwnProfile={isOwnProfile} onEdit={() => setEditing(true)} onContact={() => setContacting(true)} />
            <ProfileInfo user={profile} />
          </>
        ) : (
          <section className="container profile-empty-state">
            <div className="profile-empty-art" aria-hidden="true">♫</div>
            <p className="eyebrow">BEATEX ARTIST SPACE</p>
            <h1>{error || 'Ваш профиль начинается здесь'}</h1>
            <p>{id ? 'Проверьте ссылку или загляните позже.' : 'Войдите в аккаунт, чтобы открыть свой профиль, добавить фото и рассказать о себе.'}</p>
            <Link className="btn btn-dark rounded-pill px-4" to="/join">Войти в аккаунт</Link>
          </section>
        )}
      </main>
      <Footer />
      {editing && isOwnProfile && profile && (
        <ProfileEditor user={profile} onClose={() => setEditing(false)} onSaved={handleSaved} />
      )}
      {contacting && profile && !isOwnProfile && (
        <ContactDialog author={profile} onClose={() => setContacting(false)} />
      )}
    </>
  );
}

export default Artist;
