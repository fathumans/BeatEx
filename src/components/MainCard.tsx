import studioHero from '../assets/BitBanner.webp';

function MainCard(){
    return (
        <section className="home-hero container">
            <img src={studioHero} className="home-hero-image" alt="Музыкальная студия с рабочим местом продюсера" />
            <div className="home-hero-shade" />
            <div className="home-hero-content">
                <p className="eyebrow">МУЗЫКАЛЬНАЯ ПЛОЩАДКА</p>
                <h1>Твой звук.<br/><span>Твои люди.</span></h1>
                <p>Биты, идеи и коллаборации — всё начинается с одного знакомства.</p>
                <a className="btn btn-light rounded-pill px-4 py-3" href="/beat">Исследовать каталог <span aria-hidden="true">↗</span></a>
            </div>
            <div className="home-hero-caption"><span>01</span> PRODUCERS · ARTISTS · SOUND</div>
        </section>

    )
}

export default MainCard;
