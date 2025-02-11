function ArtistCard(){
    return (
        <div className="col-auto">
            <div className="card border-black">
                <a className="icon-link" href="/Artist/123">
                    <img src='src/assets/ArtistBanner.gif' alt='...' className="card-img-top" style={{width: 300, height: 150}}/>
                    <img src='src/assets/AritistAvatar.png' alt='...' className="card-img-overlay d-flex align-self-center ms-1 mb-5" style={{width: 64, height: 64, padding: 0, borderRadius: 100}}/>
                </a>
                <div className="card-text border-top border-black border-opacity-50">
                    <div className="row row-cols-auto d-flex align-items-center p-1">
                        <h4 className="col-8">Nickname</h4>
                        <h3 className="text-end" style={{fontSize:15}}>⭐: 4.75</h3>
                    </div>
                    <h4 className='small ms-2' style={{maxWidth: 290}}>Spec: rap, viperr, bluz, etc... </h4>
                    <h4 className='small ms-2' style={{maxWidth: 290}}>Описание: Я в шарю в этой теме я тебе мамой клянусь, я его и руки и ноги целовал </h4>
                </div>
            </div>
        </div>
    )
}
export default ArtistCard;