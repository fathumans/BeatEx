function NextUpdates(){
    return (
        <div className="container row-cols-auto bg-danger-subtle text-center p-5 mb-5 mt-5" style={{borderRadius:30}}>
            <h1>Предстоящие обновления</h1>

            <div className="row mt-5 d-flex justify-content-center">
                <div className="col-auto ms-5 me-5 text-start">
                    <div className="row mb-3">
                        <h2>
                            <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" fill="black"
                                  className="bi bi-dot" viewBox="0 0 16 16"> <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/> </svg>
                            Удобный плеер
                        </h2>
                    </div>

                    <div className="row">
                        <h2>
                            <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" fill="black"
                                 className="bi bi-dot" viewBox="0 0 16 16"> <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/> </svg>
                            Встроенный мессенджер
                        </h2>
                    </div>
                </div>


                <div className="col-auto ms-5 me-5 text-start">
                    <div className="row mb-3">
                        <h2>
                            <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" fill="black"
                                 className="bi bi-dot" viewBox="0 0 16 16"> <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/> </svg>
                            "Истории"
                        </h2>
                    </div>

                    <div className="row">
                        <h2>
                            <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" fill="black"
                                 className="bi bi-dot" viewBox="0 0 16 16"> <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/> </svg>
                            Система сделок
                        </h2>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NextUpdates