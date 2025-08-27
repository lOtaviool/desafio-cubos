import axios from "axios";
import type { ListMovies } from "../types/list-movies.type";
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const URL = `https://api.themoviedb.org/3`;


async function getListMovies(filter: string, page: number){
    
    const respose = await axios.get<ListMovies>(`${URL}/movie/${filter}?language=pt-BR&page=${page}`,{
        headers:{
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            Accept: 'application/json'
        }
    }
    );

    return respose.data;
}

async function getMovieDetails(movie_id: string | null){
    
    const respose = await axios.get<any>(`${URL}/movie/${movie_id}?language=pt-BR`,{
        headers:{
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            Accept: 'application/json'
        }
    }
    );

    return respose.data;
}


export const api = {
    getListMovies,
    getMovieDetails
}