import styles from './css_modules/zener.module.css'
import image from './assets/main_header_pic.jpg'


function Zener({theme, language}) {


    return(
        <div className={`${styles.main_header} ${theme === 'dark' ? styles.main_header_dark : ''}`}>
            <h1>
                {language === "EN" ? "Hellow, I am Linox Mloka" : "Habari, mimi ni Linox Mloka"}
            </h1>
            <div className={styles.image_wrapper}>
                <img src={image} alt="portfolio picture of Linox Mloka" className={styles.profile_image}/>
            </div>
            <h3>
                {language === "EN" ? "Welcome to my portfolio website" : "Karibu kwenye tovuti ya wasifu wangu"}
            </h3>
            <div className={styles.text_section}>
                <p>{language === "EN" ?                                                                                                                                                                                                                                                                                                               
                                      "I am university student at Dar es Salaam Institute of Technology, where I am studying Ordinary Diploma in Computer Engineering.I studied at Mongolandege Primary School, then Kibasila Secondary School in Dar es Salaam." 
                                      : 
                                      "Mimi ninasoma katika chuo cha Teknolojia cha Dar es Salaam, kwenye masomo ya Kompyuta. Nilifanikiwa kusoma Shule ya Msingi Mongolandege, halafu Shule ya Sekondari Kibasila jijini Dar es Salaam."
                   }
                </p>
                <p>{language === "EN" ? "I am Christian and believer of Jesus Christ, I love my family and friends. Also I love programming(coding) and hoping several coming years to be good programmer."
                                      : "Mimi ni mkristu mkatoliki na namwamini Yesu Kristo, nawapenda familia na marafiki zangu. Pia napenda sana programming(coding) na ninatumaini kuwa vizuri zaidi miaka kadhaa ijayo."
                   }
                </p>
            </div>
        </div>
    )
}
export default Zener 