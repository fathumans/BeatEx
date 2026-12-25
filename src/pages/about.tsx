import Header from '../components/Header';
import CategoriesNav from '../components/CategoriesNav';
import Footer from '../components/Footer';
import studioImage from '../assets/pixelcut-export.webp';
import coverImage from '../assets/AlbumCover.jpg';
import beatImage from '../assets/BitBanner.webp';

function About() {
    return (
        <>
            <Header />
            <CategoriesNav />
            <main className="container about-page">
                <section className="about-page-hero">
                    <div>
                        <p className="eyebrow">ABOUT BEATEX</p>
                        <h1>Музыка лучше,<br/><span>когда мы вместе.</span></h1>
                        <p>Ищите вдохновение, находите авторов и собирайте команду для следующих релизов.</p>
                    </div>
                    <img src={studioImage} alt="Музыкальная студия" />
                </section>
                <section className="about-story-grid">
                    <img src={beatImage} alt="Продюсерское рабочее место" loading="lazy" />
                    <div>
                        <p className="eyebrow">ИЗ ИДЕИ — В ЗВУК</p>
                        <h2>Площадка для тех, кто создаёт.</h2>
                        <p>BeatEx объединяет музыкантов вокруг идей. Здесь встречаются исполнители, битмейкеры, авторы текстов и дизайнеры, чтобы создавать музыку вместе.</p>
                    </div>
                    <img src={coverImage} alt="Обложка музыкального релиза" loading="lazy" />
                </section>
            </main>
            <Footer />
        </>
    );
}

export default About;
