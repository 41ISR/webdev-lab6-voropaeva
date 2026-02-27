import { useState } from "react"
import "./SearchPage.css"
import HouseCard from "../../components/HouseCard/HouseCard"
 
const SearchPage = () => {
    const [housesName, setHousesName] = useState([])
    const [houses, setHouses] = useState([])
    const [error, setError] = useState(undefined)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if(housesName.trim().length <= 0)return
        setError(undefined)
        setHouses([])

        try {
            const res = await fetch(`https://anapioficeandfire.com/api/houses?name=${housesName}`)
            const data = await res.json()
            if (data.Response === "False"){
                throw new Error(data.Error)
            }
            setHouses(data)
            console.log(data)
        } catch(err) {
            setError(err.message)
            console.error(err)
        }
    }

    return (
        <>
            <h1>Поиск</h1>
            <form onSubmit={handleSubmit}>
                <input
                    value={housesName}
                    onChange={(e) => setHousesName(e.target.value)}
                    type="text" />
                <button>Поиск</button>
            </form>
            <div className="houses">
                <p>{houses.map((el) => (el.name))}</p>
            </div>

              {error ? 
            (<div>{error}</div>) : 
            <div className="house-feed">
                {houses.map((house) => <HouseCard key={house.name} {...house}/>)}
            </div>}
        </>
    )
}

export default SearchPage