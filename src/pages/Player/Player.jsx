import React, {useState, useEffect } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useParams, useNavigate } from 'react-router-dom';

const Player = () => {
  const[apiData, setApiData] = useState({
    name: '',
    key: '',
    published_at: '',
    typeof: ''
  });
  const {id} = useParams();
  const navigate = useNavigate();
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhOGU5MjRmOTAwM2Y1Y2NmNmZhYWI4NTExZjk2OTZiOCIsIm5iZiI6MTc2NDIyNTgzMC43MzEsInN1YiI6IjY5MjdmMzI2YzljNWQwOTZjMDI0NjBmNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MzrwYEL-VL4MbI69wFtcEqHS7QnYKui9vA22Q2kcKnY'
  }
};
useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  // .then(res => console.log(res))
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));

}, []);

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={() => {navigate(-2)}}/>
      <iframe src={`https://www.youtube.com/embed/${apiData.key}`} frameborder="0" width='90%' height='90%' title="Trailer" allowFullScreen></iframe>
      <div className='player-info'>
      <p>{apiData.published_at.slice(0, 10)}</p>
      <p>{apiData.name}</p>
      <p>{apiData.typeof}</p>
      </div>
    </div>
  )
}

export default Player
