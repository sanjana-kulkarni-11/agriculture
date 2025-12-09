import React, { useEffect, useState } from 'react'

function Citylist() {
  let [search, setSearch] = useState("")
  let [citys, setCitys] = useState([])
  let [filterData, setFilterData]= useState("")


  let getCityData = async () => {
    const response = await fetch("http://localhost:9000/citylist");
    let result = await response.json();
    setCitys(result)
  }
  useEffect(() => {
    getCityData()
  },[]
  )

  console.log(citys)
  const handlesearch = (e) => {
    let val = e.target.valve
    setSearch(val)
    setFilterData(
      val ? citys.filter((data) => console.log(data.city_name.toLowerCase().startsWith(val.toLowerCase()))) : []
    )
  }
  console.log(search)
  return (
    <div className='mx-auto col-lg-6'>
      <input type='text' value={search} onChange={handlesearch} />
      {
        filterData.length > 0 &&
        (
          <ul>
            {
              filterData.map((citys) => {
                return (<>
                  <li>{citys.city_name}</li>
                </>)
              })  
            }
          </ul>
        )

      }

    </div>
  )
}

export default Citylist