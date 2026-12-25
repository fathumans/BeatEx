import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import CategoriesNav from '../components/CategoriesNav';
import Footer from '../components/Footer';
import defaultAvatar from '../assets/AritistAvatar.png';
import { authService, User } from '../services/authService';

function Community() {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const results = await authService.searchUsers(search.trim());
        if (active) setUsers(results);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить пользователей.');
      } finally {
        if (active) setLoading(false);
      }
    }, search ? 250 : 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [search]);

  return (
    <>
      <Header />
      <CategoriesNav />
      <main className="community-page container">
        <section className="community-heading">
          <p className="eyebrow">BEATEX COMMUNITY</p>
          <h1>Найди своих людей</h1>
          <p>Ищи музыкантов, знакомься с авторами и открывай их профили.</p>
          <label className="community-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Имя или имя пользователя"
              aria-label="Поиск пользователей"
            />
            {search && <button type="button" onClick={() => setSearch('')} aria-label="Очистить поиск">×</button>}
          </label>
        </section>

        <section className="community-results" aria-live="polite">
          <div className="community-results-heading">
            <h2>{search ? 'Результаты поиска' : 'Участники BeatEx'}</h2>
            {!loading && <span>{users.length} {users.length === 1 ? 'участник' : 'участников'}</span>}
          </div>
          {loading ? <p className="community-message">Ищем пользователей…</p> : error ? <p className="community-message community-error">{error}</p> : users.length ? (
            <div className="community-grid">
              {users.map((user) => (
                <Link className="community-card" to={`/artist/${encodeURIComponent(String(user.id))}`} key={user.id}>
                  <img src={user.avatarUrl || defaultAvatar} alt="" loading="lazy" />
                  <span className="community-card-copy">
                    <strong>{user.displayName || user.username}</strong>
                    <small>@{user.username}</small>
                    <span>{user.bio?.trim() || 'Пока без описания'}</span>
                  </span>
                  <span className="community-card-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="community-message">{search ? 'Никого не нашли. Попробуй другое имя.' : 'Пока здесь нет участников.'}</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Community;
