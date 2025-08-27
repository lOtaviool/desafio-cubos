import type { Movie } from "./movie.type";

export interface ListMovies {
    dates: [];
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}