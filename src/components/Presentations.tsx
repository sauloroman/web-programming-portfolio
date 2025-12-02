import React, { useState } from 'react';
import type { PresentationI } from '../interface/presentation.interface';
import { openPdf } from '../helpers/openPdf';

interface Props {
    title?: string,
    presentations: PresentationI[]
}

export const Presentations: React.FC<Props> = ({ presentations }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="u1-magazine animate__animated animate__fadeInRight">                
            <header className='u1-tasks__headerTop'>
                <h1 className="u1-tasks__title">Presentaciones de unidad</h1>
                <i onClick={() => setIsOpen(!isOpen)} className={`bxr bx-caret-${isOpen ? 'up' : 'down'}`}></i>
            </header>
                <div className={`u1-presentations__grid ${!isOpen ? 'u1-presentations__grid--hidden' : ''}`}>
                    {presentations.map((pres, index) => (
                        <div key={index} className="u1-presentations__card">
                            <div className="u1-presentations__card-header">
                                <i className="bx bxs-file-doc"></i>
                                <div className="u1-presentations__card-badge">
                                    <span>{pres.unit}</span>
                                </div>
                            </div>

                            <div className="u1-presentations__card-body">
                                <h3 className="u1-presentations__card-title">
                                    {pres.title}
                                </h3>
                                <p className="u1-presentations__card-description">
                                    {pres.description}
                                </p>

                                <button
                                    onClick={() => openPdf(pres.unit, pres.filePath)}
                                    className="u1-presentations__card-btn"
                                >
                                    Ver Contenido
                                    <i className="bx bx-link-external"></i>
                                </button>
                            </div>

                            <div className="u1-presentations__card-footer">
                                <div className="u1-presentations__card-info">
                                    <i className="bx bxs-file-pdf"></i>
                                    <span>Documento PDF</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
        </div>
    );
}