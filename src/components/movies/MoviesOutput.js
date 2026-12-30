import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function MoviesOutput({ item, onRemove, on }) {
  const navigate = useNavigate()

  // 등급별 CSS 클래스 및 표시 글자
  // 띄어쓰기는 무시하고 비교
  const ratings = {
    '전체관람가': ['all', 'all'],
    '12세관람가': ['twelve', '12'],
    '15세관람가': ['fifteen', '15'],
    '19세관람가': ['nineteen', '19'],
    '청소년관람불가': ['nineteen', '19']
  }

  const [ageClass, ageLabel] =
    ratings[item.movie_rating?.replace(/\s/g, '')] || ['', '']

  return (
    <>
      <li className='movieBlock'>

        {/* 영화 포스터 클릭 시 상세 페이지 이동 */}
        <Link to={`/movie/${item.no}`} className='moviePoster'>
          <img
            src={`${process.env.PUBLIC_URL}/images/movieposter/${item.movie_poster}`}
            alt={item.movie_title}
          />
        </Link>

        {/* 영화 등급 및 제목 */}
        <div className="movieAgeTextWrap">
          <p className={`moviesAge ${ageClass}`}>
            {ageLabel}
          </p>

          <p className='moviesTitle'>
            {item.movie_title}
          </p>
        </div>

        {/* 영화 상영시간 및 예매 버튼 */}
        <div className="movieButtonWrap">

          <p className='moviesLike'>
            ♥{item.movie_runtime}
          </p>

          <input
            type="button"
            className='Reservebutton'
            value='예매하기'
            onClick={() => navigate('/tickets')}
          />

        </div>

        {/* 영화 삭제 버튼 */}
        <input
          type="button"
          className={`del_btn ${on ? 'on' : ''}`}
          value='X'
          onClick={() => onRemove(item.no)}
        />

      </li>
    </>
  )
}

export default MoviesOutput