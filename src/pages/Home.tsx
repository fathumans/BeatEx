import Header from "../components/Header";
import CategoriesNav from "../components/CategoriesNav";
import Categories from "../components/Categories";
import MainCard from "../components/MainCard";
import Footer from "../components/Footer";
import JoinNow from "../components/JoinNow";
import InfoAboutProject from "../components/InfoAboutProject";


function Home() {
    return (
        <div>
            <Header />
            <CategoriesNav />
            <MainCard />
            <Categories />
            <InfoAboutProject />
            <JoinNow />
            <Footer />
        </div>
    )
}

export default Home;
