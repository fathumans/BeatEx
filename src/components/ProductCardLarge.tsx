import artistBanner from '../assets/ArtistBanner.gif';
import artistAvatar from '../assets/AritistAvatar.png';
import soundWave from '../assets/sound wave.jpg';

function ProductCardLarge(){
    return (
        <div className="container">
            <div className="row mt-2 mb-4">
                <h1>name of product</h1>
            </div>
            <div className="row">
                <div className="col-auto">
                    <div className="card" style={{width:350, height:400}}>
                        <div className="card-img">
                            <img src={artistBanner} alt='Обложка музыкального проекта' height='250' className="card-img"/>
                            <div className="card-img-overlay d-flex align-self-center" style={{padding: 5}}>
                                <a className="icon-link" href="/Artist">
                                    <img src={artistAvatar} alt='Аватар автора' style={{width: 96, height: 96, padding: 0, borderRadius:'100%'}} />
                                </a>
                            </div>
                        </div>
                        <div className="card-text">
                            <h3 className="ms-2">nickname of creator</h3>
                            <text className="row ms-2">date</text>
                            <text className="row ms-2">тип, жанр</text>
                            <text className="row ms-2">info </text>
                        </div>
                    </div>
                    <div className="container">
                        <div className="row mt-2">

                            <div className="col-auto">
                                <div className="rounded-3" style={{backgroundColor:'gray'}}>
                                    <button className="btn btn-sm bg-transparent border-0" >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" fill="white" className="bi bi-heart" viewBox="0 0 16 16">
                                            <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="col-auto">
                                <div className="rounded-3" style={{backgroundColor:'gray'}}>
                                    <div className="btn btn-sm rounded-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white" className="bi bi-chat" viewBox="0 0 16 16">
                                            <path d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105"/>
                                        </svg>
                                        <text className="text-white ms-3" style={{fontSize: 16, opacity: '50%'}}>Связаться</text>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-auto">
                    <button style={{border:'none', backgroundColor:'transparent', padding:0}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" fill="currentColor"
                             className="bi bi-play-fill" viewBox="0 0 16 16" style={{padding:0}}>
                            <path
                                d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393"/>
                        </svg>
                    </button>
                    <img src={soundWave} alt='Звуковая волна' />
                </div>
            </div>
        </div>
    )
}

export default ProductCardLarge
