import artistBanner from '../assets/ArtistBanner.gif';

function ProductCard(){
    return (
        <div className="card" style={{width:220, height:237}}>
            <a className="icon-link" href="/Product">
                <div className="card-img">
                    <img src={artistBanner} alt='Обложка музыкального проекта' height='130' className="card-img"/>
                </div>
            </a>
            <div className="card-text">
                <h2 className="ms-2">Название</h2>
                <text className="ms-1">Краткая инфа</text>
            </div>
        </div>
    )
}
export default ProductCard
