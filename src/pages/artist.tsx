import Header from "../components/Header";
import CategoriesNav from "../components/CategoriesNav";
import Footer from "../components/Footer";
import ProfileBanner from "../components/ProfileBanner";
import ProfileInfo from "../components/ProfileInfo";
import BestWorks from "../components/BestWorks";

function Artist(){
    return (
        <>
            <Header/>
            <CategoriesNav/>
            <ProfileBanner/>
            <ProfileInfo />
            <BestWorks/>
            <Footer/>
        </>
    )
}

export default Artist;