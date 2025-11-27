import React, {useMemo, useState} from 'react'
import { useCompanies } from '../context/CompaniesContext'
import { FiExternalLink } from 'react-icons/fi'
import clsx from 'clsx'
export default function CompanyTable(){
const {companies,loading,error} = useCompanies()
const [query,setQuery] = useState('')
const [industry,setIndustry] = useState('')
const [location,setLocation] = useState('')
const [sort,setSort] = useState('name_asc')
const [page,setPage] = useState(1)
const pageSize = 5
const industries = useMemo(()=>Array.from(new Set(companies.map(c=>c.industry))),[companies])
const locations = useMemo(()=>Array.from(new Set(companies.map(c=>c.location))),[companies])
const filtered = useMemo(()=>{
let out = companies.slice()
if(query) out = out.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
if(industry) out = out.filter(c => c.industry === industry)
if(location) out = out.filter(c => c.location === location)
if(sort === 'name_asc') out.sort((a,b)=>a.name.localeCompare(b.name))
if(sort === 'name_desc') out.sort((a,b)=>b.name.localeCompare(a.name))
if(sort === 'employees_desc') out.sort((a,b)=>b.employees - a.employees)
if(sort === 'employees_asc') out.sort((a,b)=>a.employees - b.employees)
return out
},[companies,query,industry,location,sort])
const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
const pageItems = filtered.slice((page-1)*pageSize, page*pageSize)


if(loading) return <div className="card small">Loading companies...</div>
if(error) return <div className="card small">Error: {error}</div>
return (
<div className="card">
<div className="filter-row">
<input className="input" placeholder="Search by name..." value={query} onChange={e=>{setQuery(e.target.value); setPage(1)}} />
<select className="input" value={industry} onChange={e=>{setIndustry(e.target.value); setPage(1)}}>
<option value="">All industries</option>
{industries.map(i=> <option key={i} value={i}>{i}</option>)}
</select>
<select className="input" value={location} onChange={e=>{setLocation(e.target.value); setPage(1)}}>
<option value="">All locations</option>
{locations.map(l=> <option key={l} value={l}>{l}</option>)}
</select>
<select className="input" value={sort} onChange={e=>setSort(e.target.value)}>
<option value="name_asc">Sort: Name ↑</option>
<option value="name_desc">Sort: Name ↓</option>
<option value="employees_desc">Sort: Employees ↓</option>
<option value="employees_asc">Sort: Employees ↑</option>
</select>
</div>


<table className="table" role="table">
<thead>
<tr>
<th>Name</th>
<th>Industry</th>
<th>Location</th>
<th>Employees</th>
<th>Website</th>
</tr>
</thead>
<tbody>
{pageItems.map(c=> (
<tr key={c.id}>
<td>
<div style={{display:'flex',flexDirection:'column'}}>
<strong>{c.name}</strong>
<span className="small">{c.id}</span>
</div>
</td>
<td>{c.industry}</td>
<td>{c.location}</td>
<td>{c.employees}</td>
<td><a className="small" href={c.website} target="_blank" rel="noreferrer">Visit <FiExternalLink style={{display:'inline'}} /></a></td>
</tr>
))}
</tbody>
</table>


<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
<div className="small">Showing {filtered.length} result(s)</div>
<div style={{display:'flex',gap:8,alignItems:'center'}}>
<button className="input" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</button>
<div className="small">Page {page} / {totalPages}</div>
<button className="input" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}>Next</button>
</div>
</div>
</div>
)
}
