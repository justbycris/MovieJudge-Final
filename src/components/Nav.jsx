import { Link } from 'react-router-dom'; 

export default function Nav() {
    return (
        <div>
                <ul className="flex gap-4">
                    <Link to="/best">
                    <li >The best🏆</li>
                    </Link>
                    <Link to="/worst">
                    <li>The worst🍅</li>
                    </Link>
                    <Link to="/to-watch">
                    <li>To watch👀</li>
                    </Link>
                </ul>
        </div>
    )
}

