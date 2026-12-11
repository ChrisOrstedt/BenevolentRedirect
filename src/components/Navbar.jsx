function Navbar() {
    const path = window.location.pathname
    return ( 
    <nav className ="nav">
        <li>
            <a href= "/works"> works </a>
        </li>
        <li>
            <a href= "/links"> links </a>
        </li>
        <li>
            <a href= "/feed"> feed </a>
        </li>
        <li>
            <a href= "/events"> events </a>
        </li>
    </nav>
    );
}

export default Navbar