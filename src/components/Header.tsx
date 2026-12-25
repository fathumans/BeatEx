import { useState, useEffect } from "react";
import { authService, User } from "../services/authService";
import beatExLogo from "../assets/BeatEx.png";
import defaultAvatar from "../assets/AritistAvatar.png";

const getAvatar = (url?: string) => url && !url.startsWith('/src/assets/') ? url : defaultAvatar;

function Header() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        // Check current local session and verify with backend
        const cachedUser = authService.getUser();
        if (cachedUser) {
            setUser(cachedUser);
        }

        if (authService.isAuthenticated()) {
            authService.getMe().then((freshUser) => {
                if (freshUser) {
                    setUser(freshUser);
                } else {
                    setUser(null);
                }
            });
        }
    }, []);

    const handleLogout = async () => {
        await authService.logout();
        setUser(null);
        window.location.href = "/home";
    };

    return (
        <header className="header p-4 sticky-top bg-white border-bottom">
            <div className="container-fluid">
                <div className="d-flex flex-wrap align-items-center justify-content-between">
                    <a className="navbar-brand my-1" href="/home">
                        <img src={beatExLogo} alt="Beat.ex" width="100" height="24" />
                    </a>

                    <ul className="nav flex-fill col-lg-4 me-lg-auto mb-2 justify-content-md-center mb-md-0">
                        <li><a href="/artist" className="nav-link px-3 text-black">Аккаунт</a></li>
                        <li><a href="/community" className="nav-link px-3 text-black">Авторы</a></li>
                        {user && <li><a href="/messages" className="nav-link px-3 text-black">Сообщения</a></li>}
                        <li><a href="/product" className="nav-link px-3 text-black">Продукт</a></li>
                        <li><a href="/subscription" className="nav-link px-3 text-black">Подписка</a></li>
                        <li><a href="/about" className="nav-link px-3 text-black">About</a></li>
                    </ul>

                    {user ? (
                        <div className="d-flex align-items-center gap-3">
                            <a href="/artist" className="text-decoration-none d-flex align-items-center gap-2 text-dark">
                                <img
                                    src={getAvatar(user.avatarUrl)}
                                    alt="avatar"
                                    className="rounded-circle border"
                                    style={{ width: 38, height: 38, objectFit: "cover" }}
                                />
                                <div className="d-flex flex-column text-start">
                                    <span className="fw-bold small">{user.displayName || user.username}</span>
                                    <span className="text-success small fw-semibold">${Number(user.balance || 0).toFixed(2)}</span>
                                </div>
                            </a>
                            <button
                                onClick={handleLogout}
                                className="btn btn-sm btn-outline-danger"
                                title="Выйти"
                            >
                                Выйти
                            </button>
                        </div>
                    ) : (
                        <div className="text text-center">
                            <a href="/join" className="btn btn-outline-dark px-4">
                                Войти
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;
