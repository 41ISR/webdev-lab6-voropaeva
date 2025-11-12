import { useEffect, useState } from "react"
import { useParams } from "react-router"
import "./HouseDetails.css"

const HouseDetalis = () => {
    const {name} = useParams()
    const [house, setHouse] = useState(undefined)
    
    useEffect(() => {
        const handleLoad = async () =>{
            try{
                const res = await fetch(`https://anapioficeandfire.com/api/houses?name=${name}`)
                const data = await res.json()
                setHouse(data[0])
                console.log(data);
                
            } catch (error){
                console.error(error)
            }
        }
        handleLoad()
    },[name]) 

    return (
        <>
            {house && (
                <div className="house-details">
                    <h1>{house.name}</h1>
                    <h2>{house.region}</h2>
                    <h3>{house.coatOfArms}</h3>
                    {/* {Object.entries(house).map((entry) => (
                      <div className="entry">
                        <span><b><h3>{entry[0]}:</h3></b></span>
                        <span>{JSON.stringify(entry[1])}</span>
                      </div> 
                    ))
                } */}
                </div>
            )}
        </>
    )
}

export default HouseDetalis