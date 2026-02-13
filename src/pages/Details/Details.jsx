import React, { useContext, useEffect, useState } from 'react'
import './Details.css'
import Navbar from '../../components/Navbar/Navbar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import play_icon from '../../assets/play_icon.png'
import love_icon from '../../assets/love.png'
import back_arrow from '../../assets/back_arrow_icon.png'
import { MyListContext } from '../MyList/MyListContext'



const Details = () => {

   const {addToList, removeToList ,list} = useContext(MyListContext)

    const {id} = useParams(); /*from titlecard */
    const [movie, setMovie] = useState(null)
    const navigate = useNavigate(); 

      //FBDM URL
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYzA0Y2E5M2FlOTlmMzQ3YTg0ZDUwNDBmOGRkMGJlYSIsIm5iZiI6MTc2Njc2NjI0NS43MTksInN1YiI6IjY5NGViNmE1YTFiMzdmY2I5YWIxZTJiYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.kAnlBFpRsqX4Ij-9_NDvw549ygXekAEtDZPhGM0JRdQ'
  }
};

useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setMovie(res))  /* individual movie from url*/
  .catch(err => console.error(err));
}, [id])

const isDup = list.some(item => item.id === movie?.id)
  return (
    <div className='details'>
       <Navbar />
           <div className="banner">
            <img src={`https://image.tmdb.org/t/p/w500${movie?.backdrop_path}`} alt="" />
          <div className="movie-name">
             <p>{movie?.original_title}</p>
             {/* <div className="overview">
                <p>{movie?.overview}</p>
             </div> */}
             <div className="vote-avg">
                <span>⭐</span>
                <p>{movie?.vote_average.toFixed(1)}</p>
             </div>
             <div className="movie-btns">
                     <Link to = {`/player/${movie?.id}`}>
                    <button className='btn'><img src={play_icon} alt="" />Play</button>
                    </Link> 
                     {isDup ? (
                          <button className='btn red-btn' onClick={() => removeToList(movie.id)}><img src={love_icon} alt="" />Remove to Whishlist</button> 
                     ) : (
                        <button className='btn red-btn' onClick={() => addToList(movie)}><img src={love_icon} alt="" />Add to Whishlist</button>
                     )
                  }

                    
                    


                     <button className='btn dark-btn' onClick={() => navigate(-1)}>
                     <img src={back_arrow} alt="" /> Back
                     </button>

             </div>
             <div className="movie-info">

                <div className="overview">
                    <span>Overview : </span>
                    <p>{movie?.overview}</p>
                </div>

                <div className="release-date">
                    <p>Releasing Date : {movie?.release_date}</p>
                </div>
             </div>

          </div>
       </div>
    </div>
  )
}

export default Details