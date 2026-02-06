import { Link } from 'react-router-dom';
import './home-page.css';

function Home() {
    return (
        <div className="home-container">
            <div className="container content-glass home-inner">
                <h1 className="home-title">Your Big Cat <span className="brand-dot" aria-hidden>•</span></h1>
                <p className="home-subtitle">Grow a playful companion — bond with taps, name them, and watch them thrive.</p>

                <div className="home-cta">
                    <Link to="/select">
                        <button className="home-button">Choose a Pet ✨</button>
                    </Link>

                    <Link to="/pet">
                        <button className="home-button secondary">My Companion 💙</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Home;
