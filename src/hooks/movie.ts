import { useQuery } from "react-query";
import { api } from "../services/movies.service";

export function useGetListMovies(filetr: string, page:number){
    const {data, isFetching, isError}= useQuery({
        queryKey: ['list-movies', filetr, page],
        queryFn: ()=> api.getListMovies(filetr, page),
        staleTime:4000,
    })

    return {data, isLoading: isFetching, isError}
}

export function useGetMovieDetails(movie_id: string | null){
    const {data, isFetching, isError}= useQuery({
        queryKey: ['movie-details', movie_id],
        queryFn: ()=> api.getMovieDetails(movie_id),
        staleTime:4000,
    })

    return {data, isLoading: isFetching, isError}
}
