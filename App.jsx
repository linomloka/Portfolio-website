import Navbar from './Navbar.jsx'
import Zener from './Zener_section.jsx'
import Codez from './Codez.jsx'
import Footer from './Footer.jsx'
import React, {useState} from 'react'

function App() {

    const [theme, setTheme] = useState("light")
    const [language, setLanguage] = useState("EN")
    
  return (
    <div className={theme}> 
      <Navbar 
              theme={theme}
              setTheme={setTheme}
              language={language}
              setLanguage={setLanguage}
      />
      <Zener 
              theme={theme}
              language={language}
      />
      <Codez 
              theme={theme}
              language={language}/>
      <Footer 
              theme={theme}
              language={language}/>
    </div>
  )
}

export default App
