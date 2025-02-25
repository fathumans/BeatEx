import { useState } from 'react';
import AuthModal from './AuthModal';

const Header: React.FC = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <header className="p-4 bg-white border-bottom sticky-top">
            <div className="container-fluid" >
                <div className="d-flex flex-wrap align-items-start justify-content-start justify-content-lg-start">

                    <a className="navbar-brand my-1" href="/Home" >
                        <img src="src/assets/Bit.ex.png" alt="Bit.ex" width="100" height="24"/>
                    </a>

                    <ul className="nav flex-fill col-lg-2 me-lg-auto mb-3 justify-content-md-center mb-md-0">
                        <li><a href="/Artist" className="nav-link px-2 text-black">Аккаунт</a></li>
                        <li><a href="/Product" className="nav-link px-2 text-black ">Продукт</a></li>
                        <li><a href="/Subscription" className="nav-link px-2 text-black ">Подписка</a></li>
                        <li><a href="/About" className="nav-link px-2 text-black ">About</a></li>
                    </ul>
                    <div className="text text-center ">
                        <button onClick={() => setShowModal(true)} className="btn btn-outline-dark me-5">Войти</button>
                        <AuthModal showModal={showModal} setShowModal={setShowModal} />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
