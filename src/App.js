// import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { NavBar } from './components';

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import axios from 'axios';
import About from "./pages/About";
import Home from "./pages/Home";
import Movie from './pages/Movie';
import MovieDetails from './pages/MovieDetails';

const API_BASE_URL = "https://www.omdbapi.com";
// &apikey = aa660442

function App() {
  //const[dataVar,helperfunc]=useState[<initializer>]
  const[isLoading,setIsLoading]=useState(false);
  const[movies, setMovies]=useState([]);
  const[inputValue,setInputValue]=useState("");
  //if we make a async function then first we want to fetch the data and then set the data
  const search = async (e) => {
    if(e.code === "Enter"){
      //fetch
      // console.log(inputValue,"<- This is our search term");
      // https://www.omdbapi.com/?s=avatar&apikey=aa660442
      setIsLoading(true);
      const response = await axios.get(API_BASE_URL + "/?s=" + inputValue + "&apikey=aa660442");
      // console.log(response.data,"<- this is our data from API");
      //set data
      setMovies(response.data.Search);
      setIsLoading(false);
      // console.log(response.data.Search);
    }
  };
  return (
    <div className="main">
      {/* NavBar->SearchBar */}
      <NavBar search={search} inputValue={inputValue} setInputValue={setInputValue} />
      {/* MovieList */}
      {/* <MovieList isLoading={isLoading} movieList={movies}/> */}
      {/* NavBar->SearchBar */}
      {/* Hi from react */}
      {/* {isLoading ? "Loading" : "Not Loading"} */}
      <Router>
        <Routes>
           <Route path="/movie-list" element={
             <Movie isLoading={isLoading} movieList={movies} />
            }
          />

          <Route
          // /movie-list/t939238u018201/details
          // /movie-list/t823748374/details
          // /movie-list/t4683483483/details
          // /movie-list/t939238u018201/details 
            path="/movie-list/:id/" 
            element={<MovieDetails/>}
          />
          <Route path="/about" element={<About/>} />
          <Route path="/" element={<Home/>} />
          

            

              

        </Routes>
       

      </Router>
    </div>
  );
}

export default App;

/**
 * now the error which I am receiving on console GET https://www.omdbapi.com/?s=kashish 401 (Unauthorized) it was because we forogt to mention the api key 
 */

/**
 * Lazy Loading in react allows you to split your code into smaller chunks,loading only the code that is needed for a particular part of your application when it is actually required.
 * React router se kya hota ki we can load different different pages without reloading bss url mein halke se changes dikhte hain 
 * all the workings on the website works as a data structure called stack
 * 
 * dekh lo basically hum log kya kr rhe ki ek parent component bnaya router ke naam se phir uske child mein ab jo jo add krna hoga krenge that is how router works saare child component inside a parent component
 * 
 * 
 * Suppose I want to ki mai movie pr press kroon toh uski details aa jaayein toh ek component bna rhi movieDetails naam se localhoat:3000/movie-list/:id browse krenge toh milega humein
 * ye humesha yaad rakhna ki hum log jab bhi new page bnayenge toh uska ek router zaroor bnayenge
 * jab hum log path likhte hain toh till the next semi colon mtlb pehle semicolon ke baad jo bhi hai that becomes our variable
 */
