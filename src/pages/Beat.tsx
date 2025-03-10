import Header from "../components/Header";
import Footer from "../components/Footer";
import CategoriesNav from "../components/CategoriesNav";
import ArtistCard from "../components/ArtistCard";


function Beat() {
    return (
        <>
            <Header/>
            <CategoriesNav/>
                <div className="card container mt-4 mb-4 shadow-sm" style={{padding:0, width: 1440, height: 600}}>
                    <img src="src/assets/BitBanner.png" className="card-img img-thumbnail" alt="..."  style={{width: 1440, height: 600, }}/>
                    <div className="card-img-overlay row text-center d-flex align-items-end">
                        <div className="row row-cols-3">
                            <div className="col-3 d-flex align-items-center justify-content-center">
                                <text className="p-3 bg-dark text-white bg-opacity-50" style={{fontStyle:'Arial', fontSize:64, fontKerning:'none', borderRadius:15 }}>Биты</text>
                            </div>
                            <div className="col-6 d-flex align-items-end justify-content-center">
                                <form className="input-group" style={{width: 520}} role="search">
                                    <input type="search" className="form-control shadow-none" style={{borderRadius: 50}} placeholder="Искать..." aria-label="seacrh"/>
                                </form>
                            </div>
                            <div className="col-3 p-3 bg-dark text-white bg-opacity-50" style={{borderRadius:15}} >
                                <h4 className="lh-base" style={{fontSize:'medium', fontFamily:'Arial', fontWeight:'lighter'}}>Бит — это основа любой композиции. Он задает ритм и динамику трека, определяя его характер и стиль. Бит состоит из ударных инструментов и часто является основным элементом, вокруг которого строится вся музыка</h4>
                            </div>
                        </div>
                    </div>
                </div>
            <div className="container-fluid border-top border-bottom mt-5 mb-2">
                <h1 className="text-center p-3">Авторы</h1>
            </div>
            <div className="container p-3">
                <h4 className="navbar-nav dropdown text-end mb-3">
                    <li className="dropdown">
                        <button className="btn dropdown-toggle" data-bs-toggle="dropdown">
                            Сортировать
                        </button>
                    </li>
                </h4>
                <div className="row">
                    <ArtistCard/>
                    <ArtistCard/>
                    <ArtistCard/>
                    <ArtistCard/>
                </div>

            </div>
            <Footer/>
        </>
    )
}

export default Beat;