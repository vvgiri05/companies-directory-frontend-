import React from 'react'
import { CompaniesProvider } from './context/CompaniesContext'
import CompanyTable from './components/CompanyTable'


export default function App(){
return (
<CompaniesProvider>
<div className="container">
<header style={{marginBottom:18}}>
<h1 style={{fontSize:28}}>Companies Directory</h1>
<p className="small">Browse, filter, sort and paginate companies. (Mock API)</p>
</header>


<main>
<CompanyTable />
</main>


<footer style={{marginTop:18}} className="small">Built with React + Vite — demo mock data</footer>
</div>
</CompaniesProvider>
)
}
