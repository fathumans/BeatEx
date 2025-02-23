function InfoAboutProject() {

    return (
            <div className="card container-fluid border-0 text-center mt-5">
                <div className="card-img d-flex justify-content-center">
                    <img src="src/assets/InfoAboutProjectBanner.png" alt="..." style={{width: 1700, height: 700, opacity:"25%", borderRadius:20}} />
                    <div className="card-img-overlay">
                        <div className="container p-5 mt-5">
                            <div className="row card-text mb-5">
                                <h1 className="text-start" style={{fontSize:82}}>Bit.ex</h1>
                            </div>
                            <div className="row container card-text">
                                <text className="d-flex justify-content-start align-text-bottom" style={{fontSize:32}}> Мы - площадка объединяющая людей и музыкантов</text>
                                <text className="d-flex justify-content-start align-text-bottom" style={{fontSize:32}}> Наша задача максимально облегчить поиск и  </text>
                                <text className="d-flex justify-content-start align-text-bottom" style={{fontSize:32}}> ....  </text>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

    )
}
export default InfoAboutProject;