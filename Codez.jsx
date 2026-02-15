import styles from './css_modules/codez.module.css'

function Codez({theme, language}) {

     return(
          <>
               <p className={styles.codez_head}><b>
                    {language === "EN" ? "The list of programming languages I am familiar with:"
                                       : "Orodha ya lugha za kiprogramu ninazozifahamu:" } </b>
               </p>
               <div className={`${styles.codez_main} ${theme === 'dark' ? styles.codez_main_dark : ''}`}>                  
                 <div className={`${styles.codez_child2} ${styles.html}`}>
                      <h1>HTML</h1>
                      <p className={styles.card_text}>{language === "EN" ? "My first programming language to learn, the one teached about divs and paragraphs. Oh! also the one made write 'Hello World!', it was so fun to learn it and enabled to make structure of my webpages."
                                                                         :
                                                                           "Lugha yangu ya kwanza ya kiprogramu kujifunza, lugha ambayo ilinifundisha vigawanyo na aya za kiprogramu. Oh! pia ilinifundisha kuandika 'Habari dunia!', inafuraisha kujifuza na kuniwezesha kujenga mfumo wa tovuti zangu."}</p>
                 </div>

                 <div className={`${styles.codez_child2} ${styles.css}`}>
                      <h1>CSS</h1>
                      <p className={styles.card_text}>{language === "EN" ? "My second programming language learned, the one enabled me to decorate my webpages. Through this language, made me fall in love with beautiness of styled webpages."
                                                                         :
                                                                           "Lugha ya pili ya kiprogramu kujifunza, lugha ambayo iliniwezesha kurembesha tovuti zangu. Kupitia lugha hii, ilifanya nivutiwe na uzuri wa tovuti zilizorembwa."}</p>
                 </div>

                 <div className={`${styles.codez_child2} ${styles.react}`}>
                      <h1>REACT.JS</h1>
                      <p className={styles.card_text}>{language === "EN" ? "Another language I learned after having desire to make my websites a little bit interractive. Enabled to make active buttons which can make a change to the website, it's absolutely feels like a magic."
                                                                         :
                                                                           "Lugha ya kiprogramu nyingine niliyojifunza baada ya kuwa na hamu ya kufanya tovuti zangu ziwe na muingiliano kiasi. Imeniwezesha kujenga vitufe vinavyoweza kuleta utofauti kwenye tovuti, kiukweli inahisi kama muujiza"}</p>
                 </div>

                 <div className={`${styles.codez_child2} ${styles.python}`}>
                      <h1>PYTHON</h1>
                      <p className={styles.card_text}>{language === "EN" ? "Most recent programming language to learn, with the aim of making some back-end developments to store data. Also the language which can enable to produce many interactivities to make my websites more active"
                                                                         : "Lugha ya kipogramu ya karibu zaidi kujifunza, nikiwa nina lengo la kufanya uundaji wa nyuma wa tovuti ili kuhifadhi data. Pia ni lugha ambayo inaniwezesha kutengeneza miingiliano mingi zaidi na kufanya tovuti zangu kuwa hai zaidi."}</p>
                 </div>
               </div>
          </>
    )
}
export default Codez
