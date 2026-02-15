import styles from "./css_modules/footer.module.css";
import { FaEnvelope, FaGithub } from "react-icons/fa";

const Footer = ({language}) => {
  const email = "linoxmloka@gmail.com";

  const head_italic = "Let's Connect"
  const head_italic_sw = "Njoo tuongee"

  return (
    <section className={styles.contact}>
      <h1 className={styles.title}>{language === "EN" ? <i>{head_italic}</i>
                                                      : <i>{head_italic_sw}</i> }
      </h1>
      <p className={styles.subtitle}>
        {language === "EN" ? "Have a question or just want to say hi?"
                           : "Una swali au unataka kusema mambo?" }
      </p>

      <div className={styles.contactBox}>
        <h3 className={styles.heading}>
          {language === "EN" ? "Reach out at:"
                             : "Nifikie kupitia:" }
        </h3>

        {/* Email link */}
        <a
          href={`mailto:${email}`}
          className={styles.emailBox}
        >
          <FaEnvelope />
          <span>{email}</span>
        </a>

        <h3 className={styles.heading}>
          {language === "EN" ? "Or find me on:"
                             : "Au nipate kwenye:" }
        </h3>

        {/* GitHub link */}
        <div className={styles.socials}>
          <a
            href="https://github.com/linomloka"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btn}
          >
            <FaGithub /> GitHub
          </a>
        </div>
      </div>

      <footer className={styles.footer}>
        {language === "EN" ? "Produced with ♥ by Linox Mloka. @2026."
                           : "Imejengwa kwa ♥ na Linox Mloka. @2026." }
      </footer>
    </section>
  );
};

export default Footer;
