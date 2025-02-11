import Header from "../components/Header";
import Footer from "../components/Footer";

function Subscription () {
    return (
        <div>
            <Header/>
            <div className="container-fluid flex-1 p-4 row justify-content-md-center row-cols-3 mb-3 text-center">
                <div className="col">
                    <div className="card mb-3 rounded-3 shadow">
                        <div className="card-header py-3">
                            <h4 className="my-0 fw-normal">Lite</h4>
                        </div>
                        <div className="card-body">
                            <h1 className="card-title pricing-card-title">₽99<small
                                className="text-body-secondary fw-light">/месяц</small>
                            </h1>
                            <ul className="list-unstyled mt-3 mb-4">
                                <li>Ограниченный функционал сайта</li>
                                <li>В</li>
                                <li>Техническая поддержка</li>
                                <li>Доступ к новым функциям в дальнейшем</li>
                            </ul>
                            <button type="button" className="w-75 btn btn-lg btn-dark">Приобрести</button>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card mb-4 rounded-3 shadow">
                        <div className="card-header py-3">
                            <h4 className="my-0 fw-normal">Pro</h4>
                        </div>
                        <div className="card-body">
                            <h1 className="card-title pricing-card-title">₽169<small
                                className="text-body-secondary fw-light">/месяц</small>
                            </h1>
                            <ul className="list-unstyled mt-3 mb-4">
                                <li>Анимированный банер профиля</li>
                                <li>Продвижение сайтом</li>
                                <li>Техническая поддержка 24/7</li>
                                <li>Доступ к новым функциям в дальнейшем</li>
                            </ul>
                            <button type="button" className="w-75 btn btn-lg btn-dark">Приобрести</button>
                        </div>
                    </div>
                </div>
            </div>
            <h2 className="display-6 text-center mb-4">Возможности</h2>
            <div className="table-responsive container">
                <table className="table text-center">
                    <thead>
                    <tr>
                        <th className="width: 34%;"></th>
                        <th className="width: 22%;">Бесплатно</th>
                        <th className="width: 22%;">Lite</th>
                        <th className="width: 22%;">Pro</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <th scope="row" className="text-start">Создание аккаунта</th>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row" className="text-start">Редактирование профиля</th>
                        <td></td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row" className="text-start">Рейтинг пользователя</th>
                        <td></td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row" className="text-start">Просмотр профиля</th>
                        <td></td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    </tbody>

                    <tbody>
                    <tr>
                        <th scope="row" className="text-start">Доступ к портфолио</th>
                        <td/>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row" className="text-start">Контактные данные</th>
                        <td></td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row" className="text-start">Попадание в топ`ы(WIP)</th>
                        <td></td>
                        <td>
                            <svg className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </svg>
                        </td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row" className="text-start">Мессенджер(WIP)</th>
                        <td></td>
                        <td></td>
                        <td>
                            <text className="bi" width="24" height="24">
                                <span>&#10003;</span>
                            </text>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
            <Footer/>
        </div>
    )
}


export default Subscription;