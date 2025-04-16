import { useEffect, useState } from 'react';

interface Theme {
    name: string;
    value: string;
}

const themes: Theme[] = [
    { name: 'Light', value: 'light' },
    { name: 'Dark', value: 'dark' },
];

const ThemeSwitcher: React.FC = () => {
    const [theme, setTheme] = useState<string>('light');

    // Load the saved theme from localStorage
    useEffect(() => {
        const savedTheme = localStorage.getItem('selectedTheme');
        if (savedTheme) {
            setTheme(savedTheme);
        } else {
            setTheme('light'); // Default theme
        }
    }, []);

    // Set the theme and save it to localStorage
    const handleThemeChange = (selectedTheme: string) => {
        setTheme(selectedTheme);
        document.documentElement.setAttribute('data-theme', selectedTheme);
        localStorage.setItem('selectedTheme', selectedTheme);
    };

    return (
        <div className="dropdown position-fixed bottom-0 end-0 m-3">
            <button
                className="btn btn-secondary dropdown-toggle"
                type="button"
                id="themeDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-brilliance" viewBox="0 0 16 16">
                    <path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16M1 8a7 7 0 0 0 7 7 3.5 3.5 0 1 0 0-7 3.5 3.5 0 1 1 0-7 7 7 0 0 0-7 7"/>
                </svg>
            </button>
            <ul className="dropdown-menu" aria-labelledby="themeDropdown">
                {themes.map((t) => (
                    <li key={t.value}>
                        <a
                            className="dropdown-item"
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                handleThemeChange(t.value);
                            }}
                        >
                            {t.name}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ThemeSwitcher;