import PortfolioCard from "./PortfolioCard";
import ArtistCard from "./ArtistCard";


function SimilarArtists(){
    return(
        <div className="container mt-5">
            <div className="row">
                <div className="col-10">
                    <h2 className="ms-2">Похожие авторы</h2>
                </div>
                <div className="col-2">
                    <button className='btn ms-3 border-0'> Показать больше </button>
                </div>

                <div className="container mt-3">
                    <div className="row">
                        <div className="col">
                            <ArtistCard/>
                        </div>
                        <div className="col">
                            <ArtistCard/>
                        </div>
                        <div className="col">
                            <ArtistCard/>
                        </div>
                        <div className="col">
                            <ArtistCard/>
                        </div>
                    </div>

                </div>


            </div>
        </div>
    )
}
export default SimilarArtists;