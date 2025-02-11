function MainCard(){
    return (
        <div className="card container mt-4 mb-4 shadow-lg" style={{padding:0, width: 1440, height: 600}}>
            <img src="https://placebear.com/1440/600" className="card-img img-thumbnail" alt="..."  style={{width: 1440, height: 600, }}/>
            <div className="card-img-overlay row text-center d-flex align-items-end">
                <div className="row row-cols-auto">
                    <div className="col-3 d-flex align-items-center justify-content-center">
                        <text className="p-3" style={{fontStyle:'Arial', fontSize:64, fontKerning:'none', borderRadius:15 }}></text>
                    </div>
                    <div className="col-6 d-flex align-items-end justify-content-center">
                        <form className="input-group" style={{width: 520}} role="search">
                            <input type="search" className="form-control shadow-none" style={{borderRadius: 50}} placeholder="Искать..." aria-label="seacrh"/>
                        </form>
                    </div>
                    <div className="col-3 p-3" style={{borderRadius:15}} >
                        <h4 className="lh-base" style={{fontSize:'medium', fontFamily:'Arial', fontWeight:'lighter'}}></h4>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainCard;