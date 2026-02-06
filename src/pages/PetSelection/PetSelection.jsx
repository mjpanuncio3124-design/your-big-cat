import { useNavigate } from 'react-router-dom';
import { usePet } from '../../context/PetContext';
import './pet-selection.css';

export default function PetSelection() {
    const navigate = useNavigate();
    const { selectThePet } = usePet();

    const pets = [
        { id: 1, name: 'Tiger', sprite: '🐯' },
        { id: 2, name: 'Lion', sprite: '🦁' },
        { id: 3, name: 'Leopard', sprite: '🐆' },
        { id: 4, name: 'BlackPanther', sprite: '🐈‍⬛' }
    ];

    const handleSelect = (pet) => {
        selectThePet(pet);
        navigate('/pet');
    };

    return (
        <div className="pet-select">
            <div className="container content-glass">
                <h1>Choose Your Favorite Big Cat!</h1>
                <p className="home-subtitle">Pick your Favorite Big Cat!</p>

                <div className="pet-grid">
                    {pets.map(pet => (
                        <button
                            key={pet.id}
                            className="pet-card"
                            onClick={() => handleSelect(pet)}
                            aria-label={`Choose ${pet.name}`}
                        >
                            <div className="emoji" style={{ fontSize: '45px' }}>{pet.sprite}</div>
                            <div className="pet-name">{pet.name}</div>

                            <div className="pet-meta" aria-hidden>
                                <span className="pet-badge">Popular</span>
                                <span className="pet-hint">Tap to adopt</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
