import HeaderLogged from "../components/HeaderLogged";
import {useState} from "react";
import {Modal} from "react-bootstrap";
import ThemeSelector from "../components/ThemeSelector";

function About() {
    const [modalShow, setModalShow] = useState(false);

    return (
        <>
            <HeaderLogged/>
            <ThemeSelector />
            <div className="container">
                <div className="row row-cols-md-4 justify-content-center align-items-center p-4">
                    <a href="/Text">
                        <img src='src/assets/TextCategory.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Тексты'/>
                    </a>
                    <a href="/Mix">
                        <img src='src/assets/MixCategory.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Сведение'/>
                    </a>
                    <a href="/Remix">
                        <img src='src/assets/RemixCategory.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Ремиксы'/>
                    </a>
                    <a href="/TrackCover">
                        <img src='src/assets/AlbumCover.jpg' className="img-thumbnail shadow-lg"
                             style={{borderRadius: '40px'}} alt='Обложки'/>
                    </a>
                </div>


                <div className="col-2">
                    <div className="rounded-3" style={{backgroundColor: 'gray'}}>
                        <button className="btn btn-sm bg-transparent border-0" onClick={() => setModalShow(true)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white"
                                 className="bi bi-gear" viewBox="0 0 16 16">
                                <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0"/>
                                <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z"/>
                            </svg>
                            <text className="text-white ms-3">Редактировать</text>
                        </button>
                    </div>
                </div>

                <MyModal show={modalShow} onHide={() => setModalShow(false)}/>
            </div>
        </>
    )
}

function MyModal(props) {
    return (
        <Modal {...props} className="modal-xl">
            <Modal.Header closeButton>
                <Modal.Title>Редактирование профиля</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="row">
                    <div className="col-3">
                        <div className="mb-3">
                            <h3 className="form-label">Описание профиля</h3>
                            <textarea className="form-control" id="profileDescription"></textarea>
                        </div>
                    </div>
                    <input type="img" className="form-control" id="profileImage"/>
                    <div className="col-4">

                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer className="d-flex justify-content-center">
                <button className="btn nav1 btnhover" onClick={props.onHide}>
                    Сохранить
               </button>
            </Modal.Footer>
        </Modal>
    );
}

export default About