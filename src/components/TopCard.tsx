import beatsImage from '../assets/BitBanner.webp';
import melodyImage from '../assets/MelodyCategory.jpg';
import drumImage from '../assets/DrumPartyCategory.jpg';
import remixImage from '../assets/RemixCategory.jpg';

const moods = [
    { title: 'After hours', subtitle: 'Тёмные биты и ночные идеи', image: beatsImage, link: '/beat', label: '01 / BEATS' },
    { title: 'Soft focus', subtitle: 'Мелодии с большим воздухом', image: melodyImage, link: '/Melody', label: '02 / MELODIES' },
    { title: 'In the pocket', subtitle: 'Ритм, который держит трек', image: drumImage, link: '/DrumParty', label: '03 / RHYTHM' },
    { title: 'Flip the feeling', subtitle: 'Знакомое в новом звучании', image: remixImage, link: '/Remix', label: '04 / REMIX' }
];

function TopCard() {
    return (
        <section className="mood-section container">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">LISTEN · CREATE · CONNECT</p>
                    <h2>С чего начнётся твой следующий трек?</h2>
                </div>
                <span>Свежие идеи для новой музыки</span>
            </div>
            <div className="mood-grid">
                {moods.map((mood) => (
                    <a className="mood-card" href={mood.link} key={mood.title}>
                        <img src={mood.image} alt="" loading="lazy" />
                        <span className="mood-card-shade" />
                        <span className="mood-card-label">{mood.label}</span>
                        <span className="mood-card-copy">
                            <strong>{mood.title}</strong>
                            <small>{mood.subtitle}</small>
                        </span>
                        <span className="mood-card-arrow" aria-hidden="true">↗</span>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default TopCard;
