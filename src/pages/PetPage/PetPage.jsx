import { Link } from 'react-router-dom';
import { usePet } from '../../context/PetContext';
import PetDisplay from "../../components/PetDisplay/PetDisplay";
import './pet-page.css';

export default function PetPage() {
    const { selectedPet, bondingLevel, incrementBond, petName, bondTarget, savePetName } = usePet();
    if (!selectedPet) {
        return (
            <div className="pet-page">
                <h2>No Pet Selected!</h2>
                <Link to="/select">
                    <button>Choose a Pet</button>
                </Link>
            </div>
        );
    }

    return (
        <div className="pet-page">
            <div className="container content-glass pet-hub">
                {/* LEFT: Stage */}
                <aside className="stage" aria-hidden>
                    <div className="plinth">
                        <div className="pet-surface">
                            <div className="stage-emoji">{selectedPet.sprite}</div>
                        </div>
                        <div className="plinth-shadow" />
                    </div>

                    <div className="stage-caption">
                        <div className="stage-title"></div>
                        <div className="stage-sub"></div>
                    </div>
                </aside>

                {/* RIGHT: Info & controls */}
                <main className="info-panel">
                    <header className="info-header">
                        <div className="meta">
                            <div className="pet-title">{petName || selectedPet.name}</div>
                            <div className="pet-sub">{selectedPet.name} • {selectedPet.id}</div>
                        </div>
                        <div className="pill">Companion</div>
                    </header>

                    <section className="info-body">
                        <PetDisplay
                            name={petName || selectedPet.name}
                            mood={selectedPet.sprite}
                            bondingLevel={bondingLevel}
                            onBond={incrementBond}
                            bondTarget={bondTarget}
                            petName={petName}
                            onSaveName={savePetName}
                        />

                        <div className="stats-row">
                            <div className="stat">
                                <div className="stat-label">Bond Progress</div>
                                <div className="progress" aria-hidden>
                                    <div className="progress__track">
                                        <div className="progress__bar" style={{ width: `${Math.min(100, Math.round((bondingLevel / bondTarget) * 100))}%` }} />
                                    </div>
                                    <div className="progress__label">{Math.min(bondingLevel, bondTarget)} / {bondTarget} ❤</div>
                                </div>
                            </div>

                            <div className="stat">
                                <div className="stat-label">Mood</div>
                                <div className="mood-pill">{selectedPet.sprite} <span className="mood-text">Happy</span></div>
                            </div>
                        </div>

                        <div className="history">
                            <div className="history-title">Recent</div>
                            <ul>
                                <li>Bonded (+{Math.min(2, bondingLevel)})</li>
                                <li>Picked: {selectedPet.name}</li>
                                <li>Named: {petName || '—'}</li>
                            </ul>
                        </div>

                        <div className="action-bar">
                            <button className="big-bond-btn" onClick={incrementBond} aria-label="Bond with companion">Give a Bond ❤️</button>

                            <div className="rename">
                                <label htmlFor="pet-name" className="visually-hidden">Pet name</label>
                                <input id="pet-name" className="name-input" placeholder="Give a name…" defaultValue={petName || ''} onBlur={(e) => e.target.value && savePetName(e.target.value)} />
                                <small className="rename-hint">(or save from the Pet card)</small>
                            </div>
                        </div>
                    </section>
                </main>
            </div>

            <div style={{ marginTop: 18, textAlign: 'center' }}>
                <Link to="/"><button className="home-button secondary">Back Home</button></Link>
            </div>
        </div>
    );
}
