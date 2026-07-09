import PaisGrid from "@/componentes/PaisGrid/PaisGrid";
import { getPaises } from "@/services/pais.services";
import Link from "next/link";
import styles from "@/app/page.module.css";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {

  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const token = cookieStore.get("token");

  if (!token) {
    redirect("/login");
  }

  const paises = await getPaises(cookieHeader);

  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroConteudo}>
          <h1>Preparados para o seu próximo destino? ✈️</h1>
          <p>Explore o mundo e monte a lista dos países dos seus sonhos.</p>
          <Link href="/explorar" className={styles.heroBtn}>
            Explorar países
          </Link>
        </div>
      </section>

      <div className={styles.listaHeader}>
        <h2>Minha Lista</h2>
        <p>Os países que você quer visitar</p>
      </div>

      <PaisGrid paises={paises} />
    </main>
  );
}
