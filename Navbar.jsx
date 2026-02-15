import styles from './css_modules/navbar.module.css'

function Navbar({theme, setTheme, language, setLanguage}) {

    const languageClick = () => setLanguage(language === "EN" ? "SW" : "EN")

    return (
        <div className={styles.navbar}>
            <button className={styles.navbar_buttons} type='button'
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                aria-label="Toggle theme"
                title={language === "EN" ? "Change theme" : "Badili mandhari"}>
                {theme === "light" ? "🌙" : "☀️"}
            </button>

            <button type="button" className={styles.navbar_buttons}
                onClick={languageClick}
                aria-label="Toggle language"
                title={language === "EN" ? "Change language" : "Badili lugha"}>
                {language}
            </button>
        </div>
    )
}

export default Navbar
