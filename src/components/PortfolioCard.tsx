import artistBanner from '../assets/ArtistBanner.gif';

function PortfolioCard(){
    return (
        <div className="card" style={{width:220, height:260}}>
            <a className="icon-link" href="/Product">
                <div className="card-img">
                    <img src={artistBanner} alt='Обложка музыкального проекта' height='130' className="card-img"/>
                </div>
            </a>
                <div className="card-text">
                    <h2 className="ms-2">Название</h2>
                    <text className="ms-1">Краткая инфа</text>
                    <div className="row-cols-auto mt-2">
                        <div className="btn ms-2 bg nav1" >Оценить</div>
                    </div>

                </div>
        </div>
    )
}
export default PortfolioCard
