import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'


const CompaniesContext = createContext()


export function useCompanies(){
return useContext(CompaniesContext)
}


export function CompaniesProvider({children}){
const [companies,setCompanies] = useState([])
const [loading,setLoading] = useState(true)
const [error,setError] = useState(null)


useEffect(()=>{
let cancelled = false
async function fetchData(){
try{
setLoading(true)
// fetch local mock JSON
const res = await axios.get('/src/api/mockCompanies.json')
if(!cancelled){ setCompanies(res.data) }
}catch(err){
console.error(err); if(!cancelled) setError('Failed to load companies')
}finally{ if(!cancelled) setLoading(false) }
}
fetchData()
return ()=>{ cancelled = true }
},[])


return (
<CompaniesContext.Provider value={{companies,setCompanies,loading,error}}>
{children}
</CompaniesContext.Provider>
)
}