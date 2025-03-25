import HeaderLogged from "../components/HeaderLogged";
import ProfileEdit from "../components/ProfileEdit";
import InfiniteScroll from "../components/InfiniteScroll";

function About() {
    return (
        <>
            <HeaderLogged />
            <link rel="stylesheet" href="../../styles.css"/>
            <div className="container">
                <div className="row row-cols-md-4 justify-content-center align-items-center p-4">
                    <a href="/Text">
                        <img src='src/assets/TextCategory.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Тексты'/>
                    </a>
                    <a href="/Mix">
                        <img src='src/assets/MixCategory.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Сведение'/>
                    </a>
                    <a href="/Remix">
                        <img src='src/assets/RemixCategory.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Ремиксы'/>
                    </a>
                    <a href="/TrackCover">
                        <img src='src/assets/AlbumCover.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Обложки'/>
                    </a>
                </div>
            </div>


            <ProfileEdit />
            <button className="btn btn-outline-dark me-5"> +++ </button>
            <InfiniteScroll />
        </>
    )
}

export default About