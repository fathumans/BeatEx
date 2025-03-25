import { useState, useEffect } from "react";
import ArtistCard from "./ArtistCard";

const InfiniteScroll = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const maxItems = 5;

    // Функция для генерации новых элементов
    const generateNewItems = () => {
        const newItems = Array({ length: 1 }, (index) => {
            return items.length + index + 1;
        });
        setItems((prevItems) => [...prevItems, ...newItems]);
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


    useEffect(() => {
        generateNewItems();
    }, []);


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
            {items.map(() => (<CustomElement />))}
            {loading && <p className="text-center m-3">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </p>}
        </div>
    );
};

export default InfiniteScroll;