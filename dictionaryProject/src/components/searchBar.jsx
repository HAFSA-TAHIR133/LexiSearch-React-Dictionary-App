import { useNavigate } from "react-router-dom";
import { useState,useEffect,useRef } from "react";
import '../App.css'

function SearchBar(){
    const navigate = useNavigate();
    const inputRef=useRef(null);

    useEffect(()=>{
        if(inputRef.current){
            inputRef.current.focus();
        }
    },[])

    const [word,setWord] =useState("");
    const handleSearch =(e)=>{
        e.preventDefault();
        if(word.toLowerCase().trim() !== ""){
            navigate(`/wordDetails/${word}`);
        }
    }
    return(
        <>
            <form onSubmit={handleSearch} className="searchPage">
                <input type="text" placeholder="Search Meaning" value={word} onChange={(e)=> {setWord(e.target.value)}}
                    ref={inputRef}/>
                <button type="submit">Click To Search</button>
            </form>
            <button onClick={()=> navigate(`/`)}>Go Back To Home Page</button>
        </>
    );
}
export default SearchBar;