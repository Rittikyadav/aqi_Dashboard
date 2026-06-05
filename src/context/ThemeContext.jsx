import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const ThemeContext = createContext();

export function ThemeProvider({
    children,
}) {
    const [darkMode, setDarkMode] = useState(() => {
        const savedTheme =
            localStorage.getItem("aqi-theme");

        return savedTheme
            ? JSON.parse(savedTheme)
            : true;
    });

    useEffect(() => {
        localStorage.setItem(
            "aqi-theme",
            JSON.stringify(darkMode)
        );

        document.documentElement.classList.toggle(
            "dark",
            darkMode
        );
    }, [darkMode]);

    const toggleTheme = () => {
        setDarkMode((prev) => !prev);
    };

    return (
        <ThemeContext.Provider
            value={{
                darkMode,
                toggleTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => {
    return useContext(ThemeContext);
};