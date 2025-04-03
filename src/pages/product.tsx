import Header from "../components/Header";
import CategoriesNav from "../components/CategoriesNav";
import Footer from "../components/Footer";
import ProductCardLarge from "../components/ProductCardLarge";
import SimilarProducts from "../components/SimilarProducts";
import SimilarArtists from "../components/SimilarArtists";

function Product(){
    return (
        <>
            <Header/>
            <CategoriesNav/>
            <ProductCardLarge />
            <SimilarProducts />
            <SimilarArtists />
            <Footer/>
        </>


    )
}
export default Product;