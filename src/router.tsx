import { Routes, Route } from 'react-router-dom';
import ListMovies from './pages/list-movies';
import MovieDetails from './pages/movie-details';

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<ListMovies />} />
      <Route path="/movie-details" element={<MovieDetails />} />
    </Routes>
  );
}