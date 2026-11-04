import React from 'react'
import styles from './MovieCard.module.css'
import { FaCirclePlay } from 'react-icons/fa6'
import { BsPlusCircle } from 'react-icons/bs'
import { GoCheckCircleFill } from 'react-icons/go'
import { IoIosArrowDropdownCircle } from 'react-icons/io'

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
    let geners = ['Adventure', 'Action', 'Thriller'];

    return (
        // 1.(Main Wrapper)
        <div className={styles.cardWrapper}>
            
            {/* 2. hover */}
            <img 
                className={styles.poster} 
                src={`${IMAGE_BASE}${movie?.poster_path}`} 
                alt="poster image" 
            />
            
            {/* 3. (Hover) */}
            <div className={styles.hoverCard}>
                
                {/* hover photo */}
                <img 
                    className={styles.hoverImage} 
                    src={`${IMAGE_BASE}${movie?.poster_path}`} 
                    alt="hover image" 
                />

                {/* (Badge) */}
                <div className={styles.badge}>
                    badge
                </div>

                {/*  (Button Row) */}
                <div className={styles.buttonRow}>
                    <FaCirclePlay className={styles.circleButton} color="#FFF" size={40} />
                    <BsPlusCircle className={styles.circleButton} color="#FFF" size={40} />
                    <GoCheckCircleFill className={styles.circleButton} color="#FFF" size={40} />
                    <IoIosArrowDropdownCircle className={styles.circleButtonSmall} color="#FFF" size={40} />

                </div>

                {/*(Metadata Row) */}
                <div className={styles.metaRow}>
                    <span className={styles.tag}>U/A 16+</span>
                    <span className={styles.tag}>Movie</span>
                    <span className={styles.tag}>HD</span>
                </div>

                {/* (Genres) */}
                <div className={styles.geners}>
                    {geners?.map((g, index) => {
                        return (
                            <span key={index}>
                                {g}
                                {index < geners.length - 1 && (
                                    <span className={styles.dot}>•</span>
                                )}
                            </span>
                        );
                    })}
                </div>

            </div>
        </div>
    )
}

export default MovieCard
