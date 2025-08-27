import { useEffect, useState } from "react"
import { useGetListMovies } from "../hooks/movie"
import { Button, Form, Spinner } from "react-bootstrap";
import type { Movie } from "../types/movie.type";
import styled from "styled-components";
import MovieCard from "../components/movie-card";
import { PrimaryButton } from "../components/buttons";

// import { PrimaryButton, SecondaryButton } from "../components/buttons";

const ListContent = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); 
    gap: 1rem;
    padding: 20px;
    justify-content: center !important;
    border-radius: 12px;
    background-color: #EBEAF814;
`;

const SearchContent = styled.div`
  justify-content: center;
  margin-bottom: 2rem;
  width: auto;
  border-radius: 1rem;
  padding: 1rem;
`;

export default function ListMovies(){
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('popular');
    // const [query, setQuery] = useState('');
    const {data, isLoading, isError} = useGetListMovies(filter, page);

    return(
        <div>
            <SearchContent>
                <div style={{display: "flex", gap: "5px"}}>
                    <Form.Control
                    placeholder="Digite o aqui"
                    data-testid="input-text"
                    onChange={(e) => setSearch(e.target.value)}
                    type="text"
                    value={search}
                    />
                    <button data-testid="submit-button" style={{width:'100px'}} onClick={() => console.log(search)}>
                        Buscar
                    </button>
                </div>
                <br />
                <div style={{display: "flex", gap:"10px", justifyContent: "center"}}>
                    <PrimaryButton onClick={()=>setFilter('popular')}>Populares</PrimaryButton>
                    <PrimaryButton onClick={()=>setFilter('now_playing')}>Nos Cinemas</PrimaryButton>
                    <PrimaryButton onClick={()=>setFilter('top_rated')}>Mais Votados</PrimaryButton>
                    <PrimaryButton onClick={()=>setFilter('upcoming')}>Estreia</PrimaryButton>
                </div>
            </SearchContent>
            <ListContent>
                {isLoading && <Spinner animation="border" />}
                {isError && <h4>Ocorreu algum problema :(</h4>}
                {data && data.results.map((movie: Movie, index)=>(
                    <MovieCard key={index} movie={movie}></MovieCard>
                ))}
            </ListContent>
        </div>
    )
}