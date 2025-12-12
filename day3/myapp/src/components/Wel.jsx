import { Button } from '@mui/material'
import React,{useState} from 'react'
const Wel = () => {
  var [name, setName] = useState()
const Alter = () => {
  setName("vasi")
}
const Change = () => {
  setName("aslu")
}
const Move= () => {
  setName("aasu")
}
  return (
    <div>
      <h2>WELCOME {name}</h2>
    <Button variant='contained' color='primary' onClick={Alter}>vasi</Button>
    <Button variant='contained' color='inherit' onClick={Change}>aslu</Button>
      <Button variant='contained' color='secondary' onClick={Move}>aasu</Button>
    </div>
  )
}

export default Wel