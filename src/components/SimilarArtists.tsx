import PortfolioCard from "./PortfolioCard";
function SimilarArtists(){
    return(
        <div className="container mt-5">
            <div className="row">
                <div className="col-10">
                    <h2>Похожие авторы</h2>
                </div>
                <div className="col-2">
                    <text> Показать больше </text>
                </div>

                <div className="container mt-3">
                    <div className="row">
                        <div className="col">
                            <PortfolioCard />
                        </div>
                        <div className="col">
                            <PortfolioCard />
                        </div>
                        <div className="col">
                            <PortfolioCard />
                        </div>
                    </div>

                </div>


            </div>
        </div>
    )
}
export default SimilarArtists;