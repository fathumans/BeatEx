import studioPhoto from '../assets/pixelcut-export.webp';

function InfoAboutProject() {
    return (
        <section className="about-project container">
            <div className="about-project-photo">
                <img src={studioPhoto} alt="Рабочее место музыкального продюсера в студии" loading="lazy" />
                <span className="about-photo-stamp">MAKE<br/>SOMETHING<br/>REAL</span>
            </div>
            <div className="about-project-copy">
                <p className="eyebrow">BEATEX — MUSIC PEOPLE</p>
                <h2>Сделано для тех,<br/><span>кто создаёт музыку.</span></h2>
                <p>BeatEx объединяет артистов, битмейкеров и слушателей. Здесь можно найти звук для своей идеи, показать собственные работы и встретить людей для коллаборации.</p>
                <a className="about-project-link" href="/about">Узнать больше <span aria-hidden="true">↗</span></a>
                <div className="about-project-stats">
                    <div><strong>01</strong><span>создавай</span></div>
                    <div><strong>02</strong><span>делись</span></div>
                    <div><strong>03</strong><span>звучите вместе</span></div>
                </div>
            </div>
        </section>
    );
}

export default InfoAboutProject;
