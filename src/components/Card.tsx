function Card() {
    return (
            <div className="container p-2">
                <div className="text-center fs-2 fw-medium p-4"> Топ авторов</div>
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3 gy-4">
                    <div className="col">
                        <div className="card shadow">
                            <svg className="bd-placeholder-img card-img-top" width="100%" height="225"
                                 xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: Thumbnail"
                                 preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title>
                                <rect width="100%" height="100%" fill="#FFFFFF"></rect>
                                <text x="50%" y="50%" fill="#000000" dy=".3em">Thumbnail</text>
                            </svg>
                            <div className="card-body">
                                <p className="card-text">This is a wider card with supporting text below as a natural
                                    lead-in to additional content. This content is a little bit longer.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card shadow">
                            <svg className="bd-placeholder-img card-img-top" width="100%" height="225"
                                 xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: Thumbnail"
                                 preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title>
                                <rect width="100%" height="100%" fill="#092566"></rect>
                                <text x="50%" y="50%" fill="#000000" dy=".3em">Thumbnail</text>
                            </svg>
                            <div className="card-body">
                                <p className="card-text">This is a wider card with supporting text below as a natural
                                    lead-in to additional content. This content is a little bit longer.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card shadow">
                            <svg className="bd-placeholder-img card-img-top" width="100%" height="225"
                                 xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: Thumbnail"
                                 preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title>
                                <rect width="100%" height="100%" fill="#FF0000"></rect>
                                <text x="50%" y="50%" fill="#000000" dy=".3em">Thumbnail</text>
                            </svg>
                            <div className="card-body">
                                <p className="card-text">This is a wider card with supporting text below as a natural
                                    lead-in to additional content. This content is a little bit longer.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    )
}

export default Card;