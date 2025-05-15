function TopCard(){
    return (
        <>
            <div className=" text-center fs-2 fw-medium p-4"> Лучшие авторы за месяц</div>
            <div className="container-fluid row row-cols-md-5 g-5 justify-content-center align-items-center p-4">
                <div className="col">
                    <div className="card h-100 shadow">
                        <img src="https://loremflickr.com/400/225" className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">Nickname</h5>
                            <div className="row row-cols-auto">
                                <text className="text">Rating:</text>
                            </div>
                            <p className="card-text">profile info</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card h-100 shadow">
                        <img src="https://loremflickr.com/400/225" className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">Nickname</h5>
                            <div className="row row-cols-auto">
                                <text className="text">Rating:</text>
                            </div>
                            <p className="card-text">profile info</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card h-100 shadow">
                        <img src="https://loremflickr.com/400/225" className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">Nickname</h5>
                            <div className="row row-cols-auto">
                                <text className="text">Rating:</text>
                            </div>
                            <p className="card-text">profile info</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card h-100 shadow">
                        <img src="https://loremflickr.com/400/225" className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">Nickname</h5>
                            <div className="row row-cols-auto">
                                <text className="text">Rating:</text>
                            </div>
                            <p className="card-text">profile info</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default TopCard;