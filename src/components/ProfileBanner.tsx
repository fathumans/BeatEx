function ProfileBanner () {
    return (
        <div className="container">
            <div className="card border-0 mt-4 d-flex">
                <div className="card-img d-flex justify-content-center align-items-center">
                    <img src="src/assets/ArtistBanner.gif" alt='banner' style={{borderRadius: 32}} width={1500} height={500} />
                    <div className="card-img-overlay d-flex align-items-end">
                        <a  href="...">
                            <img src="src/assets/AritistAvatar.png" alt='avatar' className="photoedit" style={{width: 200, height: 200, padding: 0, borderRadius: '100%'}}/>
                        </a>
                        <div className="container">
                            <text className="text-white" style={{fontSize: 75}}>Nickname</text>
                            <div className="row">
                                <div className="col">
                                    <div className="row row-cols-auto">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white"
                                             className="bi bi-star-fill" viewBox="0 0 16 16">
                                            <path
                                                d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                                        </svg>
                                        <h3 className="text-white">Rating:</h3>
                                    </div>
                                </div>

                                <div className="col-auto">
                                    <div className="rounded-3" style={{backgroundColor: 'gray'}}>
                                        <button className="btn btn-sm bg-transparent border-0">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white"
                                                 className="bi bi-heart" viewBox="0 0 16 16">
                                                <path
                                                    d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                <div className="col-auto">
                                    <div className="rounded-3" style={{backgroundColor: 'gray'}}>
                                        <div className="btn btn-sm rounded-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white"
                                                 className="bi bi-chat" viewBox="0 0 16 16">
                                                <path
                                                    d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105"/>
                                            </svg>
                                            <text className="text-white ms-3"
                                                  style={{fontSize: 16, opacity: '50%'}}>Связаться
                                            </text>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-auto">
                                    <div className="rounded-3" style={{backgroundColor: 'gray'}}>
                                        <div className="btn btn-sm rounded-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white"
                                                 className="bi bi-gear" viewBox="0 0 16 16">
                                                <path
                                                    d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0"/>
                                                <path
                                                    d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z"/>
                                            </svg>
                                            <text className="text-white"
                                                  style={{fontSize: 16, opacity: '50%'}}> Редактировать
                                            </text>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfileBanner