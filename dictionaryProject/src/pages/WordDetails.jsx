import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import WordCard from '../components/wordCard.jsx'
import MeaningCard from '../components/meaningCard.jsx'

function WordDetails(){
    const { word } = useParams();
    const [searchWord, setSearchWord] = useState([]);
    const [isDefinition, setIsDefinition] = useState(false);
    const [error, setError] = useState(false); 
    const navigate = useNavigate();

    useEffect(() => {
        const FetchDataFromAPI = async () => {
            setError(false); 
            try {
                const fetchData = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
                const response = await fetchData.json();
                
                if (response.title === "No Definitions Found") {
                    setError(true);
                } else {
                    setSearchWord(response);
                }
            } catch (err) {
                setError(true); 
            }
        }
        FetchDataFromAPI();
    }, [word]);

    if (!error && searchWord.length === 0) return <p className="status-msg">Loading...</p>;

    if (error) {
        return (
            <div className="wordDetails error-box">
                <h2>Oops! Word Not Found</h2>
                <p>We couldn't find definitions for "{word}". Try checking the spelling or searching a different word.</p>
                <button type="button" onClick={() => navigate(-1)}>Go Back</button>
            </div>
        );
    }

    return (
        <>
            <div className="wordDetails">
                {!isDefinition ? (
                    <>
                        <button type="button" onClick={() => navigate(-1)}>
                            Go Back
                        </button>
                        <WordCard value={searchWord[0]} />

                        <button type="button" onClick={() => setIsDefinition(true)}>
                            Click For Definitions
                        </button>
                    </>
                ) : (
                    <div className="meanings-section">
                        <h3>Meanings:</h3>
                        <button type="button" onClick={() => setIsDefinition(false)}>
                            Previous Page
                        </button>

                        {searchWord.map((value) => 
                            value.meanings.map((meaning, mIndex) => (
                                <MeaningCard
                                    key={mIndex}
                                    meaning={meaning}
                                />
                            ))
                        )}
                    </div>
                )}
            </div>
        </>
    );
}

export default WordDetails;