import Header from "../components/Header";
import CategoriesNav from "../components/CategoriesNav";
import Footer from "../components/Footer";
import ProfileBanner from "../components/ProfileBanner";
import ProfileInfo from "../components/ProfileInfo";

function Artist(){
    return (
        <>
            <Header/>
            <CategoriesNav/>
            <ProfileBanner/>
            <ProfileInfo />
            <Footer/>
        </>
    )
}

export default Artist;