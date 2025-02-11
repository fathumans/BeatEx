function Footer() {
    return (
        <div className="container">
            <footer className="d-flex flex-grow-1 justify-content-bottom align-items-top py-3 my-4 border-top sticky-bottom">
                <div className="col-md-4 d-flex align-items-center">
                    <a href="/" className="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1" />
                    <span className="mb-3 mb-md-0 text-body-secondary">© 2025 Company, Inc</span>
                </div>

                <ul className="nav col-md-8 justify-content-end list-unstyled d-flex">
                    <li className="nav-item col-auto">
                        <a className="nav-link py-2 px-0 px-lg-2" href="https://t.me/musicBitex" target="_blank" rel="noopener">
                            <img src="src/assets/telegram.png" alt="Telegram" width="32" height="32"/>
                        </a>
                    </li>
                    <li className="nav-item col-auto">
                        <a className="nav-link py-2 px-0 px-lg-2" href="https://vk.com/club229311527" target="_blank" rel="noopener">
                            <img src="src/assets/vkontakte.png" alt="Vk" width="32" height="32"/>
                        </a>
                    </li>
                </ul>
            </footer>
        </div>
    )
}

export default Footer