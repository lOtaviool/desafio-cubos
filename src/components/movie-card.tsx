import styled from "styled-components"
import type { Movie } from "../types/movie.type"
import { useNavigate } from "react-router-dom";

const CardContainer = styled.div<{ $background: string }>`
    position: relative;
    width: 235px;
    height: 355px;
    border-radius: 12px;
    overflow: hidden;
    background-image: url(${props => props.$background});
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    color: white;
    font-weight: bold;
    padding: 10px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.4);
    transition: transform 0.2s ease-in-out;

    &:hover { 
        cursor: pointer;
    }

    &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 50%;
        background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0));
        opacity: 0;
        transition: opacity 0.3s;
        pointer-events: none;
    }

    &:hover::after {
        opacity: 1;
    }
`

interface Props{
    movie: Movie
}

export default function MovieCard({movie}:Props){
    const navigate = useNavigate();

    const handleNav = () => {
        navigate(`/movie-details?id=${movie.id}`);
    }

    return(
        <CardContainer onClick={handleNav} $background={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}>
            <span>{movie.title}</span>
        </CardContainer>
    )
}