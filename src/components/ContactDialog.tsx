import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { authService, User } from '../services/authService';

type ContactDialogProps = {
  author: User;
  onClose: () => void;
};

function ContactDialog({ author, onClose }: ContactDialogProps) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const signedIn = authService.isAuthenticated();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSending(true);
    setError('');
    try {
      const result = await authService.sendContactMessage(author.id, message);
      if (result.success) setSent(true);
      else setError(result.message || 'Не удалось отправить сообщение.');
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : 'Не удалось отправить сообщение.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="contact-dialog-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title">
        <div className="profile-editor-heading">
          <div>
            <p className="eyebrow">BEATEX MESSAGE</p>
            <h2 id="contact-dialog-title">Связаться с автором</h2>
          </div>
          <button type="button" className="profile-editor-close" aria-label="Закрыть" onClick={onClose}>×</button>
        </div>

        {sent ? (
          <div className="contact-success">
            <span aria-hidden="true">✓</span>
            <h3>Сообщение отправлено</h3>
            <p>{author.displayName || author.username} увидит его во входящих сообщениях.</p>
            <div className="contact-dialog-actions">
              <Link className="btn btn-dark rounded-pill px-4" to="/messages">Открыть сообщения</Link>
              <button className="btn btn-outline-dark rounded-pill px-4" type="button" onClick={onClose}>Готово</button>
            </div>
          </div>
        ) : signedIn ? (
          <form onSubmit={submit}>
            <p className="contact-dialog-note">Напиши {author.displayName || author.username}. Ответ можно будет прочитать в разделе «Сообщения».</p>
            <label className="profile-field-label" htmlFor="contact-message">Сообщение</label>
            <textarea
              id="contact-message"
              className="form-control profile-editor-input"
              rows={6}
              maxLength={2000}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Расскажи, по какому поводу хочешь связаться…"
            />
            <div className="profile-char-count">{message.length}/2000</div>
            {error && <p className="contact-error" role="alert">{error}</p>}
            <div className="contact-dialog-actions">
              <button className="btn btn-outline-dark rounded-pill px-4" type="button" onClick={onClose}>Отмена</button>
              <button className="btn btn-dark rounded-pill px-4" type="submit" disabled={sending || !message.trim()}>{sending ? 'Отправляем…' : 'Отправить'}</button>
            </div>
          </form>
        ) : (
          <div className="contact-dialog-note">
            <p>Войди в аккаунт, чтобы написать автору. Сообщение появится у него во входящих.</p>
            <div className="contact-dialog-actions">
              <Link className="btn btn-dark rounded-pill px-4" to="/join">Войти</Link>
              <button className="btn btn-outline-dark rounded-pill px-4" type="button" onClick={onClose}>Закрыть</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default ContactDialog;
