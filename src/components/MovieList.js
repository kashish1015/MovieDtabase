import React from 'react'

import '../styles/movie-list.css';
import MovieCard from './MovieCard';

export default function MovieList({movieList, isLoading}) {
    if(isLoading){
        return "Loading Movies please wait!";
    }else{
        return (
            <div className="movie-list">
                {/* LOOP over all the moives */}
                {movieList.map((movie) => <MovieCard movie={movie} key={movie.imdbID} />)}
               
            </div>
        );

        
            
    }
 
  
}
/**
 * we have not used for each loop yahan pr kyunki ye array ke saath properly work nhi karta also new array return nahi karta
 * eg const newArr = [1,2,3,4].forEach(()=>{}) //undefined
 *    const newArr = [1,2,3,4].map(value=>value+1) //[2,3,4,5]
 */
