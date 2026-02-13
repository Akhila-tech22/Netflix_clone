import React, { useEffect, useState } from 'react'
import './Player.css'
import backarrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'


const Player = () => {

  const navigate = useNavigate()

  const [apidata, setApiData] = useState({
    name : "",
    key : "",
    published_at : "",
    type : ""
  })

  const {id} = useParams() /* from details */

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYzA0Y2E5M2FlOTlmMzQ3YTg0ZDUwNDBmOGRkMGJlYSIsIm5iZiI6MTc2Njc2NjI0NS43MTksInN1YiI6IjY5NGViNmE1YTFiMzdmY2I5YWIxZTJiYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.kAnlBFpRsqX4Ij-9_NDvw549ygXekAEtDZPhGM0JRdQ'
  }
};

useEffect(() => {

  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));

}, [])

  return (
    <div className='player'>
      <img src={backarrow_icon} alt="" onClick={() => {navigate(-2)}}/>
      <iframe width ='90%'height= '90%'
      src= {`https://www.youtube.com/embed/${apidata.key}`}
      title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apidata.published_at.slice(0,10)}</p>
        <p>{apidata.name}</p>
        <p>{apidata.type}</p>
      </div>
    </div>
  )
}

export default Player