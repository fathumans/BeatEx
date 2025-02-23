import Header from "./components/Header";
import Footer from "./components/Footer";
import MainCard from "./components/MainCard";
import CategoriesNav from "./components/CategoriesNav";
import JoinNow from "./components/JoinNow";
import Categories from "./components/Categories";
import InfoAboutProject from "./components/InfoAboutProject";
import NextUpdates from "./components/NextUpdates";



function App() {
    return (
        <div>
            <Header />
            <CategoriesNav />
            <MainCard />
            <Categories />
            <InfoAboutProject />
            <NextUpdates />
            <JoinNow />
            <Footer />
        </div>
    )
}

export default App;
