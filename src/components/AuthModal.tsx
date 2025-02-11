import { useState } from 'react';
import { Button, Modal, Form, InputGroup } from 'react-bootstrap';

interface AuthFormProps {
    onSwitchMode: () => void;
}

const LoginForm: React.FC<AuthFormProps> = ({ onSwitchMode }) => {
    return (
        <Modal.Body>
            <InputGroup className="container-fluid mb-3" style={{width:'75%'}}>
                <Form.Control className="shadow-sm" placeholder="Логин или e-mail" style={{borderRadius: 50}}/>
            </InputGroup>
            <InputGroup className="container-fluid mb-3" style={{width:'75%'}}>
                <Form.Control className="shadow-sm" type="password" placeholder="Пароль" style={{borderRadius: 50}}/>
            </InputGroup>
            <div className="col text-center">
                <div className="col-auto mb-3">
                    <Button variant="light"> Войти </Button>
                </div>
                <div className="col-auto">
                    <Button variant="light" onClick={onSwitchMode}> Регистрация </Button>
                </div>
            </div>
        </Modal.Body>
    );
};

const RegisterForm: React.FC<AuthFormProps> = ({ onSwitchMode }) => {
    return (
        <Modal.Body>
            <InputGroup className="container-fluid mb-3" style={{width: '75%'}}>
                <Form.Control className="shadow-sm" placeholder="Логин" style={{borderRadius: 50}}/>
            </InputGroup>
            <InputGroup className="container-fluid mb-3" style={{width: '75%'}}>
                <Form.Control className="shadow-sm" placeholder="Псевдоним (отображаемое имя)"
                              style={{borderRadius: 50}}/>
            </InputGroup>
            <InputGroup className="container-fluid mb-3" style={{width: '75%'}}>
                <Form.Control className="shadow-sm" type="email" placeholder="e-mail" style={{borderRadius: 50}}/>
            </InputGroup>
            <InputGroup className="container-fluid mb-3" style={{width: '75%'}}>
                <Form.Control className="shadow-sm" type="password" placeholder="Пароль" style={{borderRadius: 50}}/>
            </InputGroup>
            <div className="form-check mb-3 ms-4 ">
                <input className="form-check-input" type="checkbox" value="" id="invalidCheck" required/>
                <label className="form-check-label" htmlFor="invalidCheck">
                    Agree to terms and conditions
                </label>
                <div className="invalid-feedback">
                    You must agree before submitting.
                </div>
            </div>
            <div className="col text-center">
                <div className="col-auto mb-3">
                    <Button variant="light"> Зарегистрироваться </Button>
                </div>
                <div className="col-auto">
                    <Button variant="light" onClick={onSwitchMode}> Вход </Button>
                </div>
            </div>
        </Modal.Body>
    );
};

const AuthModal: React.FC<{
    showModal: boolean;
    setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({showModal, setShowModal}) => {
    const [isRegisterMode, setIsRegisterMode] = useState(false);

    const switchToRegister = () => setIsRegisterMode(true);
    const switchToLogin = () => setIsRegisterMode(false);

    return (
        <Modal show={showModal} onHide={() => setShowModal(false)}>
            <Modal.Header closeButton>
                <Modal.Title><img src="src/assets/Bit.ex.png" alt="Bit.ex" width="100" height="24"/></Modal.Title>
            </Modal.Header>
            {isRegisterMode ? (
                <RegisterForm onSwitchMode={switchToLogin} />
            ) : (
                <LoginForm onSwitchMode={switchToRegister} />
            )}
        </Modal>
    );
};

export default AuthModal;