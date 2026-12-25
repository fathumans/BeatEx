import beatsImage from '../assets/BitCategory.jpg';
import melodyImage from '../assets/MelodyCategory.jpg';
import drumImage from '../assets/DrumPartyCategory.jpg';
import loopsImage from '../assets/LoopsCategory.jpg';
import textImage from '../assets/TextCategory.jpg';
import mixImage from '../assets/MixCategory.jpg';
import remixImage from '../assets/RemixCategory.jpg';
import coverImage from '../assets/AlbumCover.jpg';

const categories = [
    { title: 'Биты', detail: 'Найди основу трека', image: beatsImage, href: '/beat' },
    { title: 'Мелодии', detail: 'Лови настроение', image: melodyImage, href: '/Melody' },
    { title: 'Драм-партии', detail: 'Собери свой грув', image: drumImage, href: '/DrumParty' },
    { title: 'Лупы', detail: 'Создавай быстрее', image: loopsImage, href: '/Loops' },
    { title: 'Тексты', detail: 'Найди свои слова', image: textImage, href: '/Text' },
    { title: 'Сведение', detail: 'Подчеркни звучание', image: mixImage, href: '/Mix' },
    { title: 'Ремиксы', detail: 'Посмотри иначе', image: remixImage, href: '/Remix' },
    { title: 'Обложки', detail: 'Оформи релиз', image: coverImage, href: '/TrackCover' }
];

function Categories() {
    return (
        <section className="category-section container">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">ОТ ПЕРВОЙ ИДЕИ ДО ГОТОВОГО ТРЕКА</p>
                    <h2>Найди свой звук</h2>
                </div>
                <span>8 направлений для музыкантов и создателей</span>
            </div>
            <div className="category-grid">
                {categories.map((category, index) => (
                    <a className={`category-card category-card-${index + 1}`} href={category.href} key={category.title}>
                        <img src={category.image} alt="" loading="lazy" />
                        <span className="category-card-overlay" />
                        <span className="category-card-copy">
                            <strong>{category.title}</strong>
                            <small>{category.detail}</small>
                        </span>
                        <span className="category-card-arrow" aria-hidden="true">↗</span>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default Categories;
