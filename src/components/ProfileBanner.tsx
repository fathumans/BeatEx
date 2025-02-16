function ProfileBanner () {
    return (
        <div className="container">
            <div className="card border-0 mt-4 d-flex">
                <div className="card-img d-flex justify-content-center align-items-center">
                    <img src="src/assets/ArtistBanner.gif" alt='banner' style={{borderRadius: 32}} width={1500} height={500} />
                    <div className="card-img-overlay d-flex align-items-end">
                        <img src="src/assets/AritistAvatar.png" alt='avatar' style={{width: 200, height: 200, padding: 0, borderRadius:'100%'}} />
                        <div className="container">
                            <div className="row">
                                <text className="text-white" style={{fontSize: 75}}>Nickname</text>
                            </div>
                            <div className="row row-cols-auto">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white"
                                     className="bi bi-star-fill" viewBox="0 0 16 16">
                                    <path
                                        d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                                </svg>
                                <h3 className="text-white">Rating:</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfileBanner