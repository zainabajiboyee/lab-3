// Import the Card component from React Bootstrap for styling and layout
import Card from 'react-bootstrap/Card';

// this receives 'props' as a parameter, which contains movie details passed from a parent component
const MovieItem = (props) =>{
    return(
        <div>
            <Card className="text-center">
                <Card.Body>
            <Card.Title>{props.myMovie.Title}</Card.Title>
            <img src={props.myMovie.Poster}/>
            </Card.Body>
            <Card.Footer ClassName="text-muted">{props.myMovie.Year}</Card.Footer>
            </Card>
        </div>
    )
}

// exports the component so it can be imported and used in other files
export default MovieItem;