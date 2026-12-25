function CategoriesNav() {
    return (
        <div className="nav1 container-fluid border-bottom">
            <div className="nav nav-underline justify-content-center">
                <li><a href="/beat" className="nav-link px-4 text-black ">Биты</a></li>
                <li><a href="/Melody" className="nav-link px-4 text-black ">Мелодии</a></li>
                <li><a href="/DrumParty" className="nav-link px-4 text-black ">Драм партии</a></li>
                <li><a href="/Loops" className="nav-link px-4 text-black ">Loop'ы</a></li>
                <li><a href="/Text" className="nav-link px-4 text-black ">Тексты</a></li>
                <li><a href="/Mix" className="nav-link px-4 text-black ">Сведение</a></li>
                <li><a href="/Remix" className="nav-link px-4 text-black ">Ремиксы</a></li>
                <li><a href="/TrackCover" className="nav-link px-4 text-black ">Обложки</a></li>
            </div>

        </div>
    )
}

export default CategoriesNav;
