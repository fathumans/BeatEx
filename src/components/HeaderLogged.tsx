function HeaderLogged() {
    return (
        <header className="p-4 bg-white border-bottom sticky-top">
            <div className="container-fluid row" >
                <div className="d-flex flex-wrap align-items-start justify-content-start justify-content-lg-start">

                    <a className="navbar-brand my-1" href="/Home" >
                        <img src="src/assets/BeatEx.png" alt="Beat.ex" width="100" height="24"/>
                    </a>

                    <ul className="nav flex-fill col-lg-2 me-lg-auto ms-5 justify-content-md-center">
                        <li><a href="/Artist" className="nav-link px-2 text-black">Аккаунт</a></li>
                        <li><a href="/Product" className="nav-link px-2 text-black ">Продукт</a></li>
                        <li><a href="/Subscription" className="nav-link px-2 text-black ">Подписка</a></li>
                        <li><a href="/about" className="nav-link px-2 text-black ">About</a></li>
                    </ul>

                    <div className="col-auto bg-gray me-2 mt-2">
                        <button className="bg-gray border-0 rounded-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor"
                                 className="bi bi-app-indicator" viewBox="0 0 16 16">
                                <path d="M5.5 2A3.5 3.5 0 0 0 2 5.5v5A3.5 3.5 0 0 0 5.5 14h5a3.5 3.5 0 0 0 3.5-3.5V8a.5.5 0 0 1 1 0v2.5a4.5 4.5 0 0 1-4.5 4.5h-5A4.5 4.5 0 0 1 1 10.5v-5A4.5 4.5 0 0 1 5.5 1H8a.5.5 0 0 1 0 1z"/>
                                <path d="M16 3a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
                            </svg>
                        </button>
                    </div>
                    <div className="col-1">
                        <div className="card">
                            <div className="row">
                                <div className="col-4">
                                    <a className="icon-link" href="/Artist">
                                        <img src="src/assets/AritistAvatar.png" alt='avatar' className="card-img mt-1 ms-1" style={{width: 42, height: 42, padding: 0, borderRadius:'100%'}} />
                                    </a>
                                </div>

                                <div className="col-8">
                                    <div className="card-text">
                                        <text className="fw-bold"> ~Username</text>
                                        <text> ~Balance</text>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default HeaderLogged
