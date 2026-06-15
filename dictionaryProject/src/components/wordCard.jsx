import '../App.css'

function WordCard({ value }) {
    return (
        <div className="word-card">

            <h1>{value.word}</h1>
            <p>Phonetic: {value.phonetic}</p>
        </div>
    );
}

export default WordCard;