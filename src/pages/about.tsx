import HeaderLogged from "../components/HeaderLogged";
import ProfileEdit from "../components/ProfileEdit";
import InfiniteScroll from "../components/InfiniteScroll";

function About() {
    return (
        <>
            <HeaderLogged/>
            <aside className="sidebar">
                1313213
            </aside>
            <ProfileEdit />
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

            <div className="dropdown">
                <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown"
                        aria-expanded="false">
                    Dropdown button
                </button>
                <ul className="dropdown-menu">
                    <li><a className="dropdown-item" href="#">Action</a></li>
                    <li><a className="dropdown-item" href="#">Another action</a></li>
                    <li><a className="dropdown-item" href="#">Something else here</a></li>
                </ul>
            </div>




            <ProfileEdit/>
            <button className="btn btn-outline-dark me-5"> +++</button>
            <InfiniteScroll/>
        </>
    )
}

export default About