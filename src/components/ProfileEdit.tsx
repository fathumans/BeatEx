import { useState } from 'react';

const ProfilePopup = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const togglePopup = () => {
        setIsPopupOpen(!isPopupOpen);
    };

    return (
        <div style={{ padding: '20px' }}>
            <button
                onClick={togglePopup}
                style={{
                    padding: '10px 20px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '16px'
                }}
            >
                Редактировать профиль
            </button>

            {isPopupOpen && (
                <div
                    style={{
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: 'white',
                        padding: '20px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                        zIndex: 1000,
                        width: '300px',
                        textAlign: 'center'
                    }}
                >
                    <h2>Редактирование профиля</h2>
                    <button
                        onClick={togglePopup}
                        style={{
                            padding: '8px 16px',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            marginTop: '10px'
                        }}
                    >
                        Закрыть
                    </button>
                </div>
            )}

            {/* Затемнение фона */}
            {isPopupOpen && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0)',
                        backgroundBlendMode: 'cover',
                        zIndex: 999
                    }}
                    onClick={togglePopup}
                />
            )}
        </div>
    );
};

export default ProfilePopup;