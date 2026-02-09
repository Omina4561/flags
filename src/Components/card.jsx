import './card.css'

function Card(props){
    return(
        <>
        <div className="card">
            <img src={props.img} alt="" />
            <div className="card-text">
                {props.text}
            </div>
        </div>
        </>
    )
}

export default Card