import React, { useContext } from 'react'
import './MyList.css'
import Navbar from '../../components/Navbar/Navbar'
import close_icon from '../../assets/close.png'
import { MyListContext } from './MyListContext'
import { useNavigate } from 'react-router-dom'

const MyList = () => {

  const { list , removeToList } = useContext(MyListContext)
  
  const count = list.length
  const navigate = useNavigate();

  return (
    <div className='mylist'>
      <Navbar />

      <div className="content">

        <div className="label">
          <span>My List</span>
        </div>

    
        {count === 0 && (
          <div className="empty">
            <p>Your My List is empty</p>
          </div>
        )}

        {count > 0 && (
          <>
            <div className="count">
              <p>{count} titles in your list</p>
            </div>

            <div className="list-body">
              {list.map(movie => (
                <div className="list-card" key={movie.id}>
                  <img src={close_icon} alt="" className="close_icon" onClick={() => removeToList(movie.id)}/>

                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                    alt={movie.original_title}
                    className="main_img"
                    onClick={() => navigate(`/detail/${movie.id}`)}
                  />

                  <p>{movie.original_title}</p>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  )
}

export default MyList
