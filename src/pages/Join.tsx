import Header from "../components/Header";
import Footer from "../components/Footer";
import CategoriesNav from "../components/CategoriesNav";

function Join(){
    return(
        <>
            <Header />
            <CategoriesNav />
            <div className="container p-5">
                <div className="row">
                    <div className="col-6">
                        <img className="card-img" src="src/assets/f2113d2d-25ef-4434-a362-2db908125531.png" alt="Vertical banner" />
                    </div>
                    <div className="col-auto">
                        123
                    </div>
                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Join;