function About() {
    return (
        <>
            <link rel="stylesheet" href="src/pages/styles.css"/>

            <div className="card border-0">
                <div className="card-inner">
                    <div className="card-front">
                        <img src='src/assets/BitCategory.jpg' className="img shadow-lg" style={{borderRadius: '40px'}} alt="Биты" title='Биты'/>
                    </div>
                    <div className="card-back">Bit`s</div>
                </div>
            </div>
        </>
    )
}

export default About