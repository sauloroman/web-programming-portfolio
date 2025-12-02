import React, { useMemo } from 'react'

interface Props {
    num: number,
    title: string,
    date: string,
    realTimeVisible: boolean,

    onClickFile: () => void,
    onClickLive: () => void
}

export const TaskItem: React.FC<Props> = ({ num, title, date, realTimeVisible, onClickFile, onClickLive }) => {
    
    const titleName = useMemo(() => {
        return title.length > 45 ? title.substring(0, 45) + '...' : title
    }, [])
    
    return (
        <li className='u1-tasks__item u1-tasks__item--card'>
            <div className="u1-tasks__item--booked">{num}</div>

            <div className='u1-tasks__flex'>
                <h2 className='u1-tasks__name'>{titleName}</h2>
                
                <header className="u1-tasks__header">
                    <p className='u1-tasks__date'>
                        <i className='bxr bx-calendar'></i> 
                        {date}
                    </p>
                </header>

                <div className="u1-tasks__content">
                    <button onClick={onClickFile} className='button button--link'>
                        <i className='bxr bx-file u1-tasks__fileicon'></i> 
                        Contenido
                    </button>
                    {
                        realTimeVisible && <button onClick={onClickLive} className='button button--file'>
                            <i className='bxr bx-globe-alt u1-tasks__onlineicon'></i> 
                            Online
                        </button>
                    }
                </div>
            </div>
        </li>
    )
}
