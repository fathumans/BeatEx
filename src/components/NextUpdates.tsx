import studioImage from '../assets/pixelcut-export.webp';
import waveImage from '../assets/sound wave.jpg';
import coverImage from '../assets/AlbumCover.jpg';

const features = [
    { title: 'Плеер для идей', description: 'Слушай работы и собирай вдохновение в одном месте.', image: studioImage },
    { title: 'Профили создателей', description: 'Покажи свой звук, визуальный стиль и опыт.', image: waveImage },
    { title: 'Музыка как команда', description: 'Знакомься, объединяйся и выпускай новые проекты.', image: coverImage }
];

function NextUpdates() {
    return (
        <section className="updates-section container">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">THE NEXT WAVE</p>
                    <h2>Площадка будет расти вместе с тобой</h2>
                </div>
                <span>Новые возможности уже в пути</span>
            </div>
            <div className="updates-grid">
                {features.map((feature, index) => (
                    <article className="updates-card" key={feature.title}>
                        <img src={feature.image} alt="" loading="lazy" />
                        <div className="updates-card-copy">
                            <span>0{index + 1} / COMING SOON</span>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default NextUpdates;
