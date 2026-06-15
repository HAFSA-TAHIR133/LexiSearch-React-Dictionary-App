import SearchBar from '../components/searchBar.jsx'
import { useState } from 'react';
import '../App.css'
function Home(){
    const [searchPage,setSearchPage] =useState(false);
    return(<>
        <div className="Homepage">
            
            {
                !searchPage ?(
                <>
                    <h1>Welcome To Dictionary World</h1>
                    <button type="button" onClick={()=>setSearchPage(true)}>Click to Search a Word</button>
                </>
                ):(
                    <SearchBar />
                )
            }
        </div>
    </>);
}
export default Home;