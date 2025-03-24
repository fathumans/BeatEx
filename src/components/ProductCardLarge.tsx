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
                            <img src="src/assets/ArtistBanner.gif" alt='...' height='250' className="card-img"/>
                            <div className="card-img-overlay d-flex align-self-center" style={{padding: 5}}>
                                <a className="icon-link" href="/Artist">
                                    <img src="src/assets/AritistAvatar.png" alt='avatar' style={{width: 96, height: 96, padding: 0, borderRadius:'100%'}} />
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
                </div>
                <div className="col-auto">
                    <button style={{border:'none', backgroundColor:'transparent', padding:0}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" fill="currentColor"
                             className="bi bi-play-fill" viewBox="0 0 16 16" style={{padding:0}}>
                            <path
                                d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393"/>
                        </svg>
                    </button>
                    <img src="src/assets/sound wave.jpg" alt='...'/>
                </div>
            </div>
        </div>
    )
}

export default ProductCardLarge