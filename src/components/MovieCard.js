// import React, { useEffect, useState } from 'react'
import React from 'react'
import '../styles/movie-card.css';
import { Link } from 'react-router';
/**
 * 
 * 
    {
      "Title": "Avatar",
      "Year": "2009",
      "imdbID": "tt0499549",
      "Type": "movie",
      "Poster": "https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0NjItMDJlYTRlNGJiZjcyXkEyXkFqcGc@._V1_SX300.jpg"
    },
 */
export default function MovieCard({movie}) {
  // const [borderRadius, setBorderRadius] = useState(0);
  // useEffect(() => {
  //   setInterval(() => {
  //     setBorderRadius(borderRadius + 1);
  //   },1000);
  // }, [borderRadius]);
  // console.log(movie);
  return (
    // <div style={{borderRadius: borderRadius}} className="movie-card">
    //     <img src={movie.Poster} alt={movie.Title} />
    //     <p>{movie.Title}</p>
    //     <p>Year: {movie.Year}</p>
    // </div>
    <Link to={`/movie-list/${movie.imdbID}`}>
      <div className="movie-card">
        <img src={movie.Poster} alt={movie.Title} />
        <p>{movie.Title}</p>
        <p>Year:{movie.Year}</p>
        {/* <a href={'/movie-list/${movie.imdbID}'}>Link</a> */}
      </div>
    </Link>
  )
}

/**
 * so this is a simple component which will render image tag for
 */
