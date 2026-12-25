import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import CategoriesNav from '../components/CategoriesNav';
import Footer from '../components/Footer';
import defaultAvatar from '../assets/AritistAvatar.png';
import { authService, ContactMessage, User } from '../services/authService';

function Messages() {
  const [viewer, setViewer] = useState<User | null>(() => authService.getUser());
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!authService.isAuthenticated()) {
        setLoading(false);
        return;
      }
      try {
        const [currentUser, items] = await Promise.all([authService.getMe(), authService.getContactMessages()]);
        if (!active) return;
        setViewer(currentUser);
        setMessages(items);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить сообщения.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, []);

  return (
    <>
      <Header />
      <CategoriesNav />
      <main className="messages-page container">
        <p className="eyebrow">BEATEX INBOX</p>
        <h1>Сообщения</h1>
        <p className="messages-intro">Здесь собраны сообщения, которые ты отправил и получил.</p>
        {loading ? <p className="messages-empty">Загружаем сообщения…</p> : !authService.isAuthenticated() ? (
          <section className="messages-empty-card">
            <h2>Войди, чтобы открыть сообщения</h2>
            <Link className="btn btn-dark rounded-pill px-4" to="/join">Войти в аккаунт</Link>
          </section>
        ) : error ? <p className="messages-empty">{error}</p> : messages.length ? (
          <div className="messages-list">
            {messages.map((item) => {
              const incoming = Boolean(viewer && String(item.recipientId) === String(viewer.id));
              const personId = incoming ? item.senderId : item.recipientId;
              const personName = incoming ? item.senderDisplayName : item.recipientDisplayName;
              const personUsername = incoming ? item.senderUsername : item.recipientUsername;
              const isSelf = String(item.senderId) === String(viewer?.id);
              return (
                <article className="message-card" key={item.id}>
                  <img src={incoming ? (item.senderAvatarUrl || defaultAvatar) : defaultAvatar} alt="" />
                  <div className="message-card-main">
                    <div className="message-card-heading">
                      <div>
                        <span className={`message-direction ${incoming ? 'is-incoming' : 'is-sent'}`}>{incoming ? 'Входящее' : 'Отправлено'}</span>
                        <h2>{incoming ? 'От' : 'Кому'}: <Link to={`/artist/${encodeURIComponent(String(personId))}`}>{personName || personUsername}</Link></h2>
                      </div>
                      <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })}</time>
                    </div>
                    <p>{item.message}</p>
                    {incoming && <Link className="message-reply-link" to={`/artist/${encodeURIComponent(String(personId))}`}>Ответить ↗</Link>}
                    {isSelf && <span className="message-self-note">Сообщение отправлено с этого аккаунта</span>}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <section className="messages-empty-card">
            <h2>Пока сообщений нет</h2>
            <p>Найди автора в каталоге и напиши ему — переписка появится здесь.</p>
            <Link className="btn btn-dark rounded-pill px-4" to="/community">Найти авторов</Link>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Messages;
