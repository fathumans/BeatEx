import { useState, useEffect } from "react";
import ArtistCard from "./ArtistCard";

const InfiniteScroll = () => {
    const [items, setItems] = useState<number[]>([1]);
    const [loading, setLoading] = useState(false);
    const generateNewItems = () => {
        setItems((prevItems) => [...prevItems, prevItems.length + 1]);
    };


    const handleScroll = () => {
        if (
            window.innerHeight + document.documentElement.scrollTop >=
            document.documentElement.scrollHeight - 5 &&
            !loading
        ) {
            setLoading(true);
            setTimeout(() => {
                generateNewItems();
                setLoading(false);
            }, 900); //задержка загрузки
        }
    };


    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [items, loading]);


    const CustomElement = () => (
        <div className="row mt-3">
            <div className="col">
                <ArtistCard/>
            </div>
            <div className="col">
                <ArtistCard/>
            </div>
            <div className="col">
                <ArtistCard/>
            </div>
            <div className="col">
                <ArtistCard/>
            </div>
        </div>
    );

    return (
        <div>
            {items.map((id) => (<CustomElement key={id} />))}
            {loading && <p className="text-center m-3">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </p>}
        </div>
    );
};

export default InfiniteScroll;
