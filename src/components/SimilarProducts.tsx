import PortfolioCard from "./PortfolioCard";
function SimilarProducts(){
    return(
        <div className="container mt-5">
            <div className="row">
                <div className="col-10">
                    <h2 className="ms-2" >Похожиe</h2>
                </div>
                <div className="col-auto">
                    <button className='btn dropdown ms-4 border-0'> Показать все ~ </button>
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
export default SimilarProducts;