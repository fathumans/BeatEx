function Categories(){
    return (
        <>
            <div className="container-fluid border-top border-bottom mt-5 mb-2">
                <h1 className="text-center p-3">Категории</h1>
            </div>
        <div className="container p-5 text-center mb-5">
            <div className="row row-cols-md-4 justify-content-center align-items-center p-4">
                <a className="icon-link" href="/Beat">
                    <div className="card1 border-0">
                        <div className="card1-inner">
                            <div className="card1-front">
                                <img src='src/assets/BitCategory.jpg' className="img-thumbnail" style={{borderRadius: '40px'}} alt="Биты" title='Биты'/>
                            </div>
                            <div className="card1-back" >
                                <text className="card1-text"> Биты </text>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="icon-link" href="/Melody">
                    <div className="card1 border-0">
                        <div className="card1-innerCenterLeft">
                            <div className="card1-front">
                                <img src='src/assets/MelodyCategory.jpg' className="img-thumbnail shadow-lg" style={{borderRadius: '40px'}} alt='Мелодии' />
                            </div>
                            <div className="card1-backCenterLeft">
                                <text className="card1-text"> Мелодии </text>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="icon-link" href="/DrumParty">
                    <div className="card1 border-0">
                        <div className="card1-innerCenterRight">
                            <div className="card1-front">
                                <img src='src/assets/DrumPartyCategory.jpg' className="img-thumbnail shadow-lg" style={{borderRadius: '40px'}} alt='ДрамПати'/>
                            </div>
                            <div className="card1-backCenterRight" >
                                <text className="card1-text"> ДрамПати </text>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="icon-link" href="/Loops">
                    <div className="card1 border-0">
                        <div className="card1-innerLeft">
                            <div className="card1-front">
                                <img src='src/assets/LoopsCategory.jpg' className="img-thumbnail shadow-lg" style={{borderRadius: '40px'}} alt='Loop`ы'/>
                            </div>
                            <div className="card1-back" >
                                <text className="card1-text"> Loop`ы </text>
                            </div>
                        </div>
                    </div>
                </a>
            </div>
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
        </>
    )
}

export default Categories;