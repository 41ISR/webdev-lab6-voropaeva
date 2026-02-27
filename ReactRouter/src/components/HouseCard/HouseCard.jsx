import "./HouseCard.css"
import { useNavigate } from "react-router"

const HouseCard = ({name}) => {
    const navigate = useNavigate()


     const handleClick = () => {
        navigate(`/house/${name}`)
    }



    return (
        <div onClick={handleClick} className="house-card">
            <h4 className="house-card__name">{name}</h4>

        </div>
    )
}

export default HouseCard