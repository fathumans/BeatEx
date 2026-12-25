import { ChangeEvent, FormEvent, useState } from 'react';
import { authService, User } from '../services/authService';
import defaultAvatar from '../assets/AritistAvatar.png';
import defaultBanner from '../assets/BitBanner.webp';

type ProfileEditorProps = {
  user: User;
  onClose: () => void;
  onSaved: (user: User) => void;
};

type ImageField = 'avatarUrl' | 'bannerUrl';

const profileImage = (value: string | undefined) =>
  value?.startsWith('data:image/') ? value : '';

async function compressImage(file: File, field: ImageField): Promise<string> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Выберите изображение JPG, PNG или WebP.');
  }
  if (file.size > 12 * 1024 * 1024) {
    throw new Error('Исходное изображение должно быть меньше 12 МБ.');
  }

  const bitmap = await createImageBitmap(file);
  const maxWidth = field === 'avatarUrl' ? 512 : 1600;
  const maxHeight = field === 'avatarUrl' ? 512 : 640;
  const scale = Math.min(1, maxWidth / bitmap.width, maxHeight / bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d');
  if (!context) {
    bitmap.close();
    throw new Error('Не удалось обработать изображение в браузере.');
  }
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const imageData = canvas.toDataURL('image/jpeg', field === 'avatarUrl' ? 0.82 : 0.78);
  if (imageData.length > 1_900_000) {
    throw new Error('Изображение получилось слишком большим. Выберите файл попроще.');
  }
  return imageData;
}

function ProfileEditor({ user, onClose, onSaved }: ProfileEditorProps) {
  const [displayName, setDisplayName] = useState(user.displayName || user.username);
  const [bio, setBio] = useState(user.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(profileImage(user.avatarUrl));
  const [bannerUrl, setBannerUrl] = useState(profileImage(user.bannerUrl));
  const avatarPreview = avatarUrl || defaultAvatar;
  const bannerPreview = bannerUrl || defaultBanner;
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>, field: ImageField) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    setError('');
    try {
      const image = await compressImage(file, field);
      if (field === 'avatarUrl') setAvatarUrl(image);
      else setBannerUrl(image);
    } catch (imageError) {
      setError(imageError instanceof Error ? imageError.message : 'Не удалось открыть изображение.');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const result = await authService.updateProfile({ displayName, bio, avatarUrl, bannerUrl });
      if (!result.success || !result.user) {
        throw new Error(result.message || 'Не удалось сохранить профиль.');
      }
      onSaved(result.user);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Не удалось сохранить профиль.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-editor-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="profile-editor" role="dialog" aria-modal="true" aria-labelledby="profile-editor-title">
        <div className="profile-editor-heading">
          <div>
            <p className="eyebrow">YOUR ARTIST SPACE</p>
            <h2 id="profile-editor-title">Редактировать профиль</h2>
          </div>
          <button className="profile-editor-close" type="button" aria-label="Закрыть" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="profile-editor-preview" style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 10, 14, .8), rgba(8, 10, 14, .1)), url("${bannerPreview}")` }}>
            <img src={avatarPreview} alt="Предпросмотр аватара" className="profile-editor-avatar" />
            <span>{displayName || user.username}</span>
          </div>

          <div className="profile-editor-image-fields">
            <label className="profile-upload-control">
              <span>Аватар</span>
              <span className="profile-upload-button">Выбрать изображение</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void handleImageChange(event, 'avatarUrl')} />
            </label>
            <label className="profile-upload-control">
              <span>Баннер профиля</span>
              <span className="profile-upload-button">Выбрать изображение</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void handleImageChange(event, 'bannerUrl')} />
            </label>
          </div>

          <label className="profile-field-label" htmlFor="profile-display-name">Имя на странице</label>
          <input
            id="profile-display-name"
            className="form-control profile-editor-input"
            value={displayName}
            maxLength={100}
            onChange={(event) => setDisplayName(event.target.value)}
            required
          />

          <label className="profile-field-label" htmlFor="profile-bio">О себе</label>
          <textarea
            id="profile-bio"
            className="form-control profile-editor-input"
            value={bio}
            maxLength={1600}
            rows={4}
            placeholder="Расскажите, какую музыку вы создаёте и с кем хотите работать"
            onChange={(event) => setBio(event.target.value)}
          />
          <div className="profile-char-count">{bio.length} / 1600</div>

          {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}

          <div className="profile-editor-actions">
            <button type="button" className="btn btn-light rounded-pill px-4" onClick={onClose} disabled={saving}>Отмена</button>
            <button type="submit" className="btn btn-dark rounded-pill px-4" disabled={saving}>
              {saving ? 'Сохраняем…' : 'Сохранить профиль'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ProfileEditor;
