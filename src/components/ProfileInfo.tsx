import PortfolioCard from "./PortfolioCard";

function ProfileInfo(){
    return (
        <div className="container mt-3">
            <div className="row">
                <div className="col-auto">
                    <svg width="250" height="400" xmlns="http://www.w3.org/2000/svg">
                        <rect x="1" y="1" width="250" height="400" fill='gray' rx="15" ry="15"/>
                        <text x='50' y='50' fill='black'>info about user</text>
                    </svg>
                </div>
                <div className="col">
                    <div className="container">
                        <div className="row">
                            <h4> Коллаборации </h4>
                            <div className="row">
                                <div className="col-auto">
                                    <a className="icon-link" href="/Artist">
                                        <img src='src/assets/AritistAvatar.png' alt='...' className="card-img" style={{width: 80, height: 80, padding: 0, borderRadius: 100}}/>
                                    </a>
                                </div>

                                <div className="col-auto">
                                    <a className="icon-link" href="/Artist">
                                        <img src='src/assets/AritistAvatar.png' alt='...' className="card-img" style={{width: 80, height: 80, padding: 0, borderRadius: 100}}/>
                                    </a>
                                </div>
                                <div className="col-auto">
                                    <a className="icon-link" href="/Artist">
                                        <img src='src/assets/AritistAvatar.png' alt='...' className="card-img" style={{width: 80, height: 80, padding: 0, borderRadius: 100}}/>
                                    </a>
                                </div>
                                <div className="col-auto">
                                    <a className="icon-link" href="/Artist">
                                        <img src='src/assets/AritistAvatar.png' alt='...' className="card-img" style={{width: 80, height: 80, padding: 0, borderRadius: 100}}/>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col">
                                <h3> Портфолио </h3>
                            </div>
                            <div className="col-auto">
                                <button className='btn dropdown me-5 border-0'> Показать все ~ </button>
                            </div>
                        </div>
                        <div className="row row-cols-auto">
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
            <h2 className="mt-5 mb-3">Статистика</h2>
            <div className="row row-cols-auto text-center">
                <div className="col-5 bg-light rounded-3">
                    <h3>Количество сделок:</h3>
                </div>
                <div className="col-2" />
                <div className="col-5 bg-light rounded-3">
                    <h3>Количество сделок за месяц: </h3>
                </div>
            </div>
        </div>
    )
}

export default ProfileInfo