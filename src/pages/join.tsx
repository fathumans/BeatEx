import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import joinPhoto from "../assets/f2113d2d-25ef-4434-a362-2db908125531.jpg";
import beatExLogo from "../assets/BeatEx.png";
import Footer from "../components/Footer";
import CategoriesNav from "../components/CategoriesNav";
import { authService } from "../services/authService";

const Login = () => {
    const [registerMode, setRegisterMode] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const navigate = useNavigate();

    // Login Form State
    const [loginIdentifier, setLoginIdentifier] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

    // Register Form State
    const [regEmail, setRegEmail] = useState("");
    const [regUsername, setRegUsername] = useState("");
    const [regPassword, setRegPassword] = useState("");
    const [agreeTerms, setAgreeTerms] = useState(false);

    const toggleMode = (e: React.MouseEvent) => {
        e.preventDefault();
        setRegisterMode(!registerMode);
        setErrorMessage("");
        setSuccessMessage("");
    };

    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");

        if (!loginIdentifier.trim() || !loginPassword) {
            setErrorMessage("Пожалуйста, заполните все поля.");
            return;
        }

        try {
            setLoading(true);
            const res = await authService.login({
                identifier: loginIdentifier.trim(),
                password: loginPassword
            });

            if (res.success) {
                setSuccessMessage("Вход выполнен успешно! Перенаправляем...");
                setTimeout(() => {
                    navigate("/artist");
                }, 800);
            } else {
                setErrorMessage(res.message || "Ошибка авторизации. Проверьте введенные данные.");
            }
        } catch (err: any) {
            setErrorMessage("Не удалось подключиться к серверу. Убедитесь, что бэкенд запущен.");
        } finally {
            setLoading(false);
        }
    };

    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");

        if (!regEmail.trim() || !regUsername.trim() || !regPassword) {
            setErrorMessage("Пожалуйста, заполните все обязательные поля.");
            return;
        }

        if (!agreeTerms) {
            setErrorMessage("Необходимо подтвердить согласие с правилами.");
            return;
        }

        try {
            setLoading(true);
            const res = await authService.register({
                email: regEmail.trim(),
                username: regUsername.trim(),
                password: regPassword,
                role: "artist"
            });

            if (res.success) {
                setSuccessMessage("Регистрация успешна! Перенаправляем в личный кабинет...");
                setTimeout(() => {
                    navigate("/artist");
                }, 800);
            } else {
                setErrorMessage(res.message || "Ошибка регистрации.");
            }
        } catch (err: any) {
            setErrorMessage("Не удалось подключиться к серверу. Проверьте запуск бэкенда.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {errorMessage && (
                <div className="alert alert-danger mx-auto mt-3 w-75 text-start" role="alert">
                    ⚠️ {errorMessage}
                </div>
            )}

            {successMessage && (
                <div className="alert alert-success mx-auto mt-3 w-75 text-start" role="alert">
                    ✅ {successMessage}
                </div>
            )}

            {!registerMode ? (
                <div className="container text-center mt-4">
                    <h1> Войти </h1>
                    <form onSubmit={handleLoginSubmit} className="container mt-4 w-75">
                        <div className="form-floating">
                            <input
                                type="text"
                                className="form-control"
                                id="loginIdentifier"
                                placeholder="Электронная почта или имя пользователя"
                                value={loginIdentifier}
                                onChange={(e) => setLoginIdentifier(e.target.value)}
                                disabled={loading}
                                required
                            />
                            <label htmlFor="loginIdentifier">Электронная почта или имя пользователя</label>
                        </div>
                        <div className="form-floating mt-3">
                            <input
                                type="password"
                                className="form-control"
                                id="loginPassword"
                                placeholder="Пароль"
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                disabled={loading}
                                required
                            />
                            <label htmlFor="loginPassword">Пароль</label>
                        </div>
                        <div className="form-check text-start my-3">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="rememberCheck"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            <label className="form-check-label" htmlFor="rememberCheck">
                                Запомнить меня
                            </label>
                        </div>
                        <div className="row-cols-auto">
                            <button
                                className="btn btn-lg btn-dark w-100"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Вход..." : "Войти"}
                            </button>
                        </div>
                        <div className="cols-auto mt-3">
                            <a href="/password-reset" className="text-primary text-decoration-none">
                                Забыли пароль?
                            </a>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="container text-center mt-4">
                    <h1> Регистрация </h1>
                    <form onSubmit={handleRegisterSubmit} className="container mt-4 w-75">
                        <div className="form-floating">
                            <input
                                type="email"
                                className="form-control"
                                id="regEmail"
                                placeholder="name@example.com"
                                value={regEmail}
                                onChange={(e) => setRegEmail(e.target.value)}
                                disabled={loading}
                                required
                            />
                            <label htmlFor="regEmail">Электронная почта</label>
                        </div>
                        <div className="form-floating mt-3">
                            <input
                                type="text"
                                className="form-control"
                                id="regUsername"
                                placeholder="username"
                                value={regUsername}
                                onChange={(e) => setRegUsername(e.target.value)}
                                disabled={loading}
                                required
                            />
                            <label htmlFor="regUsername">Имя пользователя</label>
                        </div>
                        <div className="form-floating mt-3">
                            <input
                                type="password"
                                className="form-control"
                                id="regPassword"
                                placeholder="Пароль (мин. 6 символов)"
                                value={regPassword}
                                onChange={(e) => setRegPassword(e.target.value)}
                                disabled={loading}
                                required
                            />
                            <label htmlFor="regPassword">Пароль</label>
                        </div>
                        <div className="form-check text-start my-3">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="termsCheck"
                                checked={agreeTerms}
                                onChange={(e) => setAgreeTerms(e.target.checked)}
                                required
                            />
                            <label className="form-check-label" htmlFor="termsCheck">
                                Согласен с условиями использования
                            </label>
                        </div>
                        <div className="row-cols-auto">
                            <button
                                className="btn btn-lg btn-dark w-100"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Регистрация..." : "Зарегистрироваться"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="container mt-4 mb-3 text-center">
                {!registerMode ? (
                    <div>
                        <span className="text-muted">Нет аккаунта? </span>
                        <a href="#" className="fw-bold text-decoration-none" onClick={toggleMode}>
                            Зарегистрироваться
                        </a>
                    </div>
                ) : (
                    <div>
                        <span className="text-muted">Уже есть аккаунт? </span>
                        <a href="#" className="fw-bold text-decoration-none" onClick={toggleMode}>
                            Войти
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

function Join() {
    return (
        <>
            <Header />
            <CategoriesNav />
            <div className="container border my-5 rounded-4 shadow-sm bg-white overflow-hidden">
                <div className="row g-0">
                    <div className="col-lg-5 d-none d-lg-block">
                        <img
                            className="img-fluid h-100 w-100 object-fit-cover"
                            src={joinPhoto}
                            alt="Vertical banner"
                        />
                    </div>
                    <div className="col-12 col-lg-7 py-4 px-3 px-md-5">
                        <div className="row d-flex justify-content-center">
                            <img src={beatExLogo} alt="BeatEx" style={{ width: '160px' }} />
                        </div>
                        <Login />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Join;
