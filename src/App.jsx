import {api} from './api/api'
import s from './App.module.css'
import { useEffect, useState } from 'react'

import logo from '/logo.png'
import { Card } from './components/card'

function App() {

  const [data,setdata] = useState ([])
  const [searchPage, setsearchPage] = useState(1)
  const [searchName, setsearchName] = useState("")
  const [erro, setErro] = useState("")
  useEffect(() => {
    setErro(false)
    api.get(`/character/?page=${searchPage}&name=${searchName}`).then((res) => {
      setdata(res.data.results)
    }).catch((er) => {
      setErro(true)
      console.error('Não foi possível acessar API ', er)
    })
  }, [searchPage,searchName])//Esse [] é o array de dependência, A função em useEffect será chamada sempre que o que estiver dentro de [] tiver o valor alterado. Se [] estiver vazio, a função será chamada apenad quando a págnina carregar



  return (
    <main>
      <img className={s.logo} src={logo} alt="Logo RM" />
      <div>
        <input type="number" value={searchPage} onChange={(e)=> setsearchPage(e.target.value)} placeholder='1/42'/>
        <input type="text" value={searchName} onChange={(e)=> setsearchName(e.target.value)} placeholder='Digite um nome de personagem'/>
      </div>
      {erro ? <h4 style={{color: 'red', backgroundColor:'lightpink', padding: '5px', borderRadius: '999px'}}>Não foi possível carregar personagens</h4> 
      :      
      <div className={s.wrapCards}>
        {data.map((item, index) => {
          return(
            <div key={index}>
              <Card 
                image={item.image} 
                name={item.name} 
                status={item.status} 
                gender={item.gender} 
                species={item.species}
                />
            </div > 
          )
        })}
      </div>}
    </main>
  )
}

export default App
