import { useNavigate } from "react-router-dom";
import '../App.css'

function MeaningCard({meaning}){
    const navigate = useNavigate();
    return(
        <>
            <div className="meaning-card">
            <h3>{meaning.partOfSpeech}</h3>

            <ul>
                {meaning.definitions.map((def, index) => (
                    <li key={index}>
                        {def.definition}
                    </li>
                ))}
            </ul>
        </div>
        </>
    );
}
export default MeaningCard;