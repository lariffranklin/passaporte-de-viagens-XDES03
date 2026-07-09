import "@/componentes/Footer/Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <p className="footer-frase">Transformando sonhos de viagem em planos.</p>
            <p className="footer-credito">
                © 2026 · Feito por{" "}
                <a href="https://github.com/lariffranklin" target="_blank">
                    Larissa Faustino ♥
                </a>
            </p>
        </footer>
    );
}
