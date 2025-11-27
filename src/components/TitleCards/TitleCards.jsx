import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import cards_data from "../../assets/cards/Cards_data";
import {Link} from 'react-router-dom'

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhOGU5MjRmOTAwM2Y1Y2NmNmZhYWI4NTExZjk2OTZiOCIsIm5iZiI6MTc2NDIyNTgzMC43MzEsInN1YiI6IjY5MjdmMzI2YzljNWQwOTZjMDI0NjBmNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MzrwYEL-VL4MbI69wFtcEqHS7QnYKui9vA22Q2kcKnY",
    },
  };

  const handleWheel = (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category? category : "now_playing"}?language=en-US&page=1`,
      options
    ) 
      .then((res) => res.json())
      .then(res=> setApiData(res.results))
      // .then((res) => console.log(res))
      .catch((err) => console.error(err));
    cardsRef.current.addEventListener("wheel", handleWheel);
  }, []);

  console.log(cards_data);
  return (
    <div className="title-cards">
      <h2>{title ? title : "Trending Now"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt={card.original_title} />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
