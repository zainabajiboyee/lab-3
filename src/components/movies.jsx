// imports the MovieItem component so we can display each movie using it
import MovieItem from './movieItem';
const Movies = (props)=>{

    // uses the 'map' function to loop through the 'myMovies' array
    return props.myMovies.map (
        (movie)=>{
            return <MovieItem myMovie={movie}></MovieItem>
        }
       
    );
}

// exports the Movies component so it can be used in other parts of the app
export default Movies;