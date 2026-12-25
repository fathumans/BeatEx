import { useState, useEffect } from "react";
import { authService, User } from "../services/authService";
import beatExLogo from "../assets/BeatEx.png";
import defaultAvatar from "../assets/AritistAvatar.png";

const getAvatar = (url?: string) => url && !url.startsWith('/src/assets/') ? url : defaultAvatar;

function HeaderLogged() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const cachedUser = authService.getUser();
        if (cachedUser) {
            setUser(cachedUser);
        }

        if (authService.isAuthenticated()) {
            authService.getMe().then((freshUser) => {
                if (freshUser) {
                    setUser(freshUser);
                }
            });
        }
    }, []);

    const handleLogout = async () => {
        await authService.logout();
        window.location.href = "/join";
    };

    return (
        <header className="p-3 bg-white border-bottom sticky-top">
            <div className="container-fluid">
                <div className="d-flex flex-wrap align-items-center justify-content-between">
                    <a className="navbar-brand my-1" href="/home">
                        <img src={beatExLogo} alt="Beat.ex" width="100" height="24" />
                    </a>

                    <ul className="nav col-auto mb-2 justify-content-center mb-md-0">
                        <li><a href="/artist" className="nav-link px-3 text-black">Аккаунт</a></li>
                        <li><a href="/product" className="nav-link px-3 text-black">Продукт</a></li>
                        <li><a href="/subscription" className="nav-link px-3 text-black">Подписка</a></li>
                        <li><a href="/about" className="nav-link px-3 text-black">About</a></li>
                    </ul>

                    <div className="d-flex align-items-center gap-3">
                        <button className="btn btn-light rounded-circle p-2" title="Уведомления">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                 className="bi bi-app-indicator" viewBox="0 0 16 16">
                                <path d="M5.5 2A3.5 3.5 0 0 0 2 5.5v5A3.5 3.5 0 0 0 5.5 14h5a3.5 3.5 0 0 0 3.5-3.5V8a.5.5 0 0 1 1 0v2.5a4.5 4.5 0 0 1-4.5 4.5h-5A4.5 4.5 0 0 1 1 10.5v-5A4.5 4.5 0 0 1 5.5 1H8a.5.5 0 0 1 0 1z"/>
                                <path d="M16 3a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
                            </svg>
                        </button>

                        <div className="card px-3 py-1 border-0 shadow-sm rounded-4">
                            <div className="d-flex align-items-center gap-2">
                                <a href="/artist">
                                    <img
                                        src={getAvatar(user?.avatarUrl)}
                                        alt="avatar"
                                        className="rounded-circle border"
                                        style={{ width: 36, height: 36, objectFit: "cover" }}
                                    />
                                </a>
                                <div className="d-flex flex-column text-start">
                                    <span className="fw-bold small">{user ? (user.displayName || user.username) : "Гость"}</span>
                                    <span className="text-success small fw-semibold">
                                        ${user ? Number(user.balance || 0).toFixed(2) : "0.00"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {user ? (
                            <button onClick={handleLogout} className="btn btn-sm btn-outline-danger">
                                Выйти
                            </button>
                        ) : (
                            <a href="/join" className="btn btn-sm btn-dark">
                                Войти
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default HeaderLogged;
