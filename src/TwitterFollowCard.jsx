import { useState } from "react"
export function TwitterFollowCard ({ children, userName })  {
const [isFollowingState, setIsFollowingState] = useState(true)  
const siguendo = isFollowingState ? 'Siguiendo' : 'Seguir'
const buttonClassName = isFollowingState ? 'tw-followCard-button is-following' : 'tw-followCard-button'

const handleClick = () => {
  setIsFollowingState(!isFollowingState)
}



return (
    <article className='tw-followCard'>
      <header className='tw-followCard-header'>
        <img
          className='tw-followCard-avatar'
          alt='El avatar de midudev'
          src={`https://unavatar.io/${userName}`}
        />
        <div className='tw-followCard-info'>
          <strong>{children}</strong>
          <span className='tw-followCard-infoUserName'>@{userName}</span>
        </div>
      </header>

      <aside>
        <button className={buttonClassName} onClick={handleClick}>
          <span className="follow">{siguendo}</span>
          <span className="unfollow">Dejar de seguir</span>
        </button>
      </aside>
    </article>
  )
}
