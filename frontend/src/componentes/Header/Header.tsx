import "@/componentes/Header/Header.css";
import { cookies } from "next/headers";
import Link from "next/link";
import LogoutButton from "../LogoutButton/LogoutButton";

export default async function Header() {

    // Verifica se está logado lendo o cookie do token
    const cookieStore = await cookies();

    const token = cookieStore.get("token");

    return (
        <header className="header">
            <nav>
                <ul>
                    <li><Link href="/">🌍 Diário de Destinos</Link></li>
                    {
                        token && (
                            <>
                                <li><Link href="/">Minha Lista</Link></li>
                                <li><Link href="/explorar">Explorar</Link></li>
                            </>
                        )
                    }
                </ul>
            </nav>
            <div>
                <ul>
                    {
                        !token && (
                            <>
                                <li><Link href="/login">Login</Link></li>
                                <li><Link href="/create">Criar Conta</Link></li>
                            </>
                        )
                    }
                    {
                        token && (
                            <li><LogoutButton /></li>
                        )
                    }
                </ul>
            </div>
        </header>
    );
}
