"use client"

import React, { useEffect, useState } from "react"


interface CountryType {
  country_iso2: string
  country_name: string
}



export function useCountry() {
  const [countries, setCountries] = useState<CountryType[]>([])
  

  // Fetch countries
  const fetchCountries = async () => {
    try {
      
      const res = await fetch(
        "https://qa2.franchise.backend.shipgl.in/api/v1/location/countries"
      )
      const data = await res.json()
      const list: CountryType[] = data?.data?.countries || []
      setCountries(list)
      
    } catch (err) {
      console.error(err)
      setCountries([])
    } 
   
  }

  useEffect(() => {
    fetchCountries()
  }, [])

 return countries;
}


  

export default useCountry