function Categories(){
    return (
        <>
            <div className="container-fluid border-top border-bottom mt-5 mb-2">
                <h1 className="text-center p-3">Категории</h1>
            </div>
        <div className="container p-5 text-center mb-5">
            <div className="row row-cols-md-4 justify-content-center align-items-center p-4">
                <a href="/Bit">
                    <img src='src/assets/BitCategory.jpg' className="img-thumbnail shadow-lg "
                         style={{borderRadius: '40px'}} alt="Биты" title='Биты'/>
                </a>
                <a href="/Melody">
                    <img src='src/assets/MelodyCategory.jpg' className="img-thumbnail shadow-lg"
                         style={{borderRadius: '40px'}} alt='Мелодии' />
                </a>
                <a href="/DrumParty">
                    <img src='src/assets/DrumPartyCategory.jpg' className="img-thumbnail shadow-lg"
                         style={{borderRadius: '40px'}} alt='ДрамПати'/>
                </a>
                <a href="/Loop">
                    <img src='src/assets/LoopsCategory.jpg' className="img-thumbnail shadow-lg"
                         style={{borderRadius: '40px'}} alt='Loop`ы'/>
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
                    <img src='https://placebear.com/300/300' className="img-thumbnail shadow-lg"
                         style={{borderRadius: '40px'}} alt='Обложки'/>
                </a>
            </div>
        </div>
        </>
    )
}

export default Categories;