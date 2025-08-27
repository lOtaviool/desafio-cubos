import { useLocation } from "react-router-dom";
import { useGetMovieDetails } from "../hooks/movie";
import { useEffect } from "react";
import styled from "styled-components";

const Poster = styled.div<{ $poster: string }>`
    width: 354.51px;
    height: 542px;
    background-image: url(${props => props.$poster});
    background-size: cover;
    background-position: center;
    border-radius: 4px;
`

const BackdropPoster = styled.div<{ $backdrop: string }>`
    width: auto;
    height: 603px;
    padding: 20px;
    display: flex;
    gap: 10px;
    align-items: center;
    background-image:
        linear-gradient(to left, rgba(0,0,0,0.5), #1A191B),
        url(${props => props.$backdrop});
    background-size: cover;
    background-position: center;
`
const Content = styled.div`
    max-width: 417.74px;
    display: flex;
    flex-direction: column;
    color: #EEEEF0;
    background-color: #23222599;
    border-radius: 4px;
    padding: 16px;
    word-wrap: break-word;
    overflow-wrap: break-word;
`

export default function MovieDetails(){
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const movieId = params.get('id');

    const {data, isLoading, isError} = useGetMovieDetails(movieId);

    useEffect(()=>{
        console.log(data)
    }, [data])

    if(!data) return null;

    return(
        <div style={{padding: '32px'}}>
            <BackdropPoster $backdrop={`https://image.tmdb.org/t/p/w200${data?.backdrop_path}`}>
                <Poster $poster={`https://image.tmdb.org/t/p/w200${data?.poster_path}`} />
                <div style={{display: "flex",flexDirection:"column", gap: '10px', maxHeight: "542px"}}>
                    <div>
                        <h2 style={{color:"#EEEEF0"}}>{data.title}</h2>
                        <span style={{color:"#B5B2BC"}}>Nome original: {data.original_title}</span>
                        <br/> <br />
                        <span style={{color:"#EEEEF0", fontStyle:"italic"}}>{data.tagline}</span>
                    </div>
                    <Content>
                        <span style={{fontWeight:"700"}}>SINOPSE</span>
                        <br />
                        <span>{data.overview}</span>
                    </Content>
                    <Content>
                        <span>Generos</span>
                        <br />
                        <div style={{display:"flex", gap:"10px"}}>
                            {data.genres.map((genre: any)=>(
                                <div key={genre.id}>
                                    {genre.name}
                                </div>
                            ))}
                        </div>
                    </Content>
                </div>
                <div>
                    
                </div>
            </BackdropPoster>
            <div>
                
            </div>
        </div>
    )
}