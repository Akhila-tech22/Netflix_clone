import React, { useEffect, useRef, useState } from 'react'
import './TitileCards.css'
import cards_data from '../../assets/cards/Cards_data'
import {Link, useNavigate} from 'react-router-dom'

const TitileCards = ({title, category}) => {

  const [apiData, setApiData] = useState([])
  const cardsRef = useRef();

  //FBDM URL
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYzA0Y2E5M2FlOTlmMzQ3YTg0ZDUwNDBmOGRkMGJlYSIsIm5iZiI6MTc2Njc2NjI0NS43MTksInN1YiI6IjY5NGViNmE1YTFiMzdmY2I5YWIxZTJiYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.kAnlBFpRsqX4Ij-9_NDvw549ygXekAEtDZPhGM0JRdQ'
  }
};
  // hanlde scroll
  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(() => {

    
fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err)); 


    cardsRef.current.addEventListener('wheel', handleWheel)
  }, [])

  const navigate = useNavigate()
  
  return (
    <div className='titilecards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
             return <Link to = {`/detail/${card.id}`}className="card" key ={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
           </Link>
          // return <Link to = {`/player/${card.id}`}className="card" key ={index}>
          //   <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
          //   <p>{card.original_title}</p>
          // </Link>
        })}
      </div>

    </div>
  )
}

export default TitileCards