function Navbar (){
    return(
        <div>
            <header>
                <div className="gamestation">
                    <h2>ELevents</h2>
                </div>
                <nav className="navbar">
                    <div class="logo">
                        <img src=""/>
                    </div>

                    <ul className="nav-links">
                        <li><a href="home.html">Home</a></li>
                        <li><a href="eventos.html">Eventos</a></li>
                        <li><a href="contato.html">Contato</a></li>
                        <li><a href=""></a></li>
                    </ul>

                    <div className="button-login">
                        <a href="entrar.html" class="btn-cinza">Entrar</a>
                        <a href="criarconta.html" class="btn-laranja">Criar Conta</a>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Navbar