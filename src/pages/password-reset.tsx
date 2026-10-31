import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CategoriesNav from "../components/CategoriesNav";
import { authService } from "../services/authService";

function PasswordReset() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const tokenFromUrl = searchParams.get("token") || "";

    const [email, setEmail] = useState("");
    const [token, setToken] = useState(tokenFromUrl);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [debugToken, setDebugToken] = useState("");

    useEffect(() => {
        if (tokenFromUrl) {
            setToken(tokenFromUrl);
        }
    }, [tokenFromUrl]);

    // Handle requesting reset link
    const handleRequestReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!email.trim()) {
            setError("Пожалуйста, укажите email.");
            return;
        }

        try {
            setLoading(true);
            const res = await authService.forgotPassword(email.trim());
            if (res.success) {
                setMessage(res.message || "Инструкции отправлены на ваш email.");
                if (res.debugResetToken) {
                    setDebugToken(res.debugResetToken);
                }
            } else {
                setError(res.message || "Ошибка при отправке запроса.");
            }
        } catch (err) {
            setError("Не удалось связаться с сервером.");
        } finally {
            setLoading(false);
        }
    };

    // Handle submitting new password
    const handleConfirmReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!token.trim()) {
            setError("Отсутствует токен сброса пароля.");
            return;
        }

        if (newPassword.length < 6) {
            setError("Новый пароль должен содержать не менее 6 символов.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Пароли не совпадают.");
            return;
        }

        try {
            setLoading(true);
            const res = await authService.resetPassword(token.trim(), newPassword);
            if (res.success) {
                setMessage("Пароль успешно изменен! Перенаправляем на страницу входа...");
                setTimeout(() => {
                    navigate("/join");
                }, 1500);
            } else {
                setError(res.message || "Неверный или просроченный токен.");
            }
        } catch (err) {
            setError("Не удалось связаться с сервером.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Header />
            <CategoriesNav />
            <div className="container my-5 py-4">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-8 col-lg-6">
                        <div className="card shadow-sm border-0 rounded-4 p-4">
                            <div className="text-center mb-4">
                                <img src="/src/assets/BeatEx.png" alt="BeatEx" style={{ width: "140px" }} />
                                <h3 className="mt-3">Восстановление пароля</h3>
                                <p className="text-muted">
                                    {token ? "Придумайте новый надежный пароль" : "Введите ваш email для получения ссылки сброса"}
                                </p>
                            </div>

                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    ⚠️ {error}
                                </div>
                            )}

                            {message && (
                                <div className="alert alert-success" role="alert">
                                    ✅ {message}
                                </div>
                            )}

                            {debugToken && (
                                <div className="alert alert-info">
                                    <small className="d-block fw-bold">Режим разработки (Debug):</small>
                                    <small className="text-break">
                                        Токен: <code>{debugToken}</code>
                                    </small>
                                    <div className="mt-2">
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => setToken(debugToken)}
                                        >
                                            Применить токен для ввода пароля
                                        </button>
                                    </div>
                                </div>
                            )}

                            {!token ? (
                                <form onSubmit={handleRequestReset}>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="resetEmail"
                                            placeholder="name@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            disabled={loading}
                                        />
                                        <label htmlFor="resetEmail">Электронная почта</label>
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn btn-dark w-100 py-2"
                                        disabled={loading}
                                    >
                                        {loading ? "Отправка..." : "Получить ссылку для сброса"}
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={handleConfirmReset}>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="resetToken"
                                            placeholder="Токен сброса"
                                            value={token}
                                            onChange={(e) => setToken(e.target.value)}
                                            required
                                            disabled={loading}
                                        />
                                        <label htmlFor="resetToken">Токен сброса</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="newPassword"
                                            placeholder="Новый пароль"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            required
                                            disabled={loading}
                                        />
                                        <label htmlFor="newPassword">Новый пароль (мин. 6 символов)</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="confirmPassword"
                                            placeholder="Повторите пароль"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            disabled={loading}
                                        />
                                        <label htmlFor="confirmPassword">Подтвердите пароль</label>
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn btn-dark w-100 py-2"
                                        disabled={loading}
                                    >
                                        {loading ? "Сохранение..." : "Сохранить новый пароль"}
                                    </button>
                                </form>
                            )}

                            <div className="text-center mt-4">
                                <a href="/join" className="text-decoration-none text-muted">
                                    ← Вернуться ко входу
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default PasswordReset;
