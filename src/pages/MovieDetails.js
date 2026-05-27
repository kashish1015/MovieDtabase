import React, { useEffect } from 'react'
import { useParams } from "react-router";
import { useState } from 'react'
import axios from 'axios';

import '../styles/movie-details.css'

export default function MovieDetails() {
  const [isLoading,setIsLoading] = useState();
  const [movieDetails,setMoviesDetails] = useState(null);
  
  const { id } = useParams();

  
  useEffect(() => {
    const fetchMovieDetails = async () => {
    const res = await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=aa660442`);
    setMoviesDetails(res.data);
    setIsLoading(false);
    console.log(res.data);
  };
    fetchMovieDetails();
  }, [id]);

  if(isLoading) {
    return <h1>Movie details are being loaded,please wait....</h1>
  }else if (movieDetails) {
    return (
    <div className="movie-details">
      <img src={movieDetails.Poster} alt={movieDetails.Title} />
      <h1>{movieDetails.Title}</h1>
      <p>Actors: {movieDetails.Actors}</p>
      <p>Awards: {movieDetails.Awards}</p>
      </div>
    );
  }else {
    return null;
  }


  // return <div>Movie Details Page</div>
  // console.log(id);
  // return (
  //   <div>
  //     Movie Details Page
  //   </div>
  // )
}


/**
 * So there is a very cool hook provided by React Router which useParams
 * 
 * we are writing the below syntax to destructure a value from element
 * const obj = {imdbID: "value", name:"movie"}
 * const imdbDB = obj["imdbID"]
 * 
 * but there is a more better and advanced way of destructuring an element using useParams hook
 * const obj ={imdbID: "value", name:"movie"};
 * const {imdbDB} = obj;
 * 
 * So Link isa component porovided by the react router and accepts only a single arguement
 * dekho basically jaise ki humein system pr jo browser ki wroking hoti hai woh ek stack ki tarah hoti hai aur saare push or pop kind operations provide krte hain
 * so react has made us easy khud hi woh pages mein change kr leta hai without need of ur manually doing it
 * our react has taken over routing basically it has  become so eassy for us to navigate from one page to another
 */