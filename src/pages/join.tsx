import {useState} from "react"
import Header from "../components/Header";
import Footer from "../components/Footer";
import CategoriesNav from "../components/CategoriesNav";

const Login = () => {
    const [RegisterMode, setRegisterMode] = useState(false);

    const toggleMode = () => setRegisterMode(!RegisterMode);
    return (
        <div>
            {!RegisterMode ? (
                <div className="container text-center mt-5">
                    <h1> Войти </h1>
                    <div className="container mt-5 w-75">
                        <div className="form-floating">
                            <input type="email || login" className="form-control" id="floatingInput" placeholder="Электронная почта или имя пользователя"/>
                            <label htmlFor="floatingInput">Электронная почта или имя пользователя</label>
                        </div>
                        <div className="form-floating mt-4">
                            <input type="password" className="form-control" id="floatingPassword" placeholder="Пароль"/>
                            <label htmlFor="floatingPassword">Пароль</label>
                        </div>
                        <div className="form-check text-start my-3">
                            <input className="form-check-input" type="checkbox" value="remember-me" id="flexCheckDefault"/>
                            <label className="form-check-label" htmlFor="flexCheckDefault">
                                Запомнить
                            </label>
                        </div>
                        <div className="row-cols-auto">
                            <button className="btn btn-lg btnhover nav1" type="submit">
                                Войти
                            </button>
                        </div>
                        <div className="cols-auto mt-3">
                            <a href="..." className="text-primary"> Забыли пароль? </a>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="row">
                    <div className="container text-center mt-5">
                        <h1> Регистрация </h1>
                        <div className="container mt-5 w-75">
                            <div className="form-floating">
                                <input type="email" className="form-control" id="floatingInput" placeholder="Электронная почта"/>
                                <label htmlFor="floatingInput">Электронная почта</label>
                            </div>
                            <div className="form-floating mt-3">
                                <input type="username" className="form-control" id="floatingInput" placeholder="Имя пользователя"/>
                                <label htmlFor="floatingInput">Имя пользователя</label>
                            </div>
                            <div className="form-floating mt-3">
                                <input type="password" className="form-control" id="floatingPassword" placeholder="Пароль"/>
                                <label htmlFor="floatingPassword">Пароль</label>
                            </div>
                            <div className="form-check text-start my-3">
                                <input className="form-check-input" type="checkbox" value="remember-me" id="flexCheckDefault"/>
                                <label className="form-check-label" htmlFor="flexCheckDefault">
                                    Согласен со всем
                                </label>
                            </div>
                            <div className="row-cols-auto">
                                <button className="btn btn-lg btnhover nav1" type="submit">
                                    Зарегистрироваться
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {!RegisterMode ? (
                <div className="container mt-5">
                    <div className="row">
                        <text className="text-center">
                            <a>Нет аккаунта?</a>
                            <a href="#" onClick={toggleMode}>
                                Зарегистрироваться
                            </a>
                        </text>
                    </div>
                </div>
            ): (
                <div className="container mt-5">
                    <div className="row">
                        <text className="text-center">
                            <a>Уже есть аккаунт?</a>
                            <a href="#" onClick={toggleMode}>
                                Войти
                            </a>
                        </text>
                    </div>
                </div>
            )}
        </div>

    )
}

function Join() {
    return(
        <>
            <Header />
            <CategoriesNav />
            <div className="container border mt-5 rounded-4 shadow-lg">
                <div className="row">
                    <div className="col-5">
                        <img className="img-fluid" src="src/assets/f2113d2d-25ef-4434-a362-2db908125531.jpg" alt="Vertical banner"/>
                    </div>
                    <div className="col mt-4">
                        <div className="row d-flex justify-content-center">
                            <img src="src/assets/BeatEx.png" alt="BeatEx" style={{width:'35%'}} />
                        </div>
                        <Login />
                    </div>
                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Join;