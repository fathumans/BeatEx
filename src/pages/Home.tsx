import Header from "../components/Header";
import CategoriesNav from "../components/CategoriesNav";
import Categories from "../components/Categories";
import MainCard from "../components/MainCard";
import Footer from "../components/Footer";
import JoinNow from "../components/JoinNow";


function Home() {
    return (
        <div>
            <Header />
            <CategoriesNav />
            <MainCard />
            <Categories />
            <JoinNow />
            <Footer />
        </div>
    )
}

export default Home;
