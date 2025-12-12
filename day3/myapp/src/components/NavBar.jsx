import { AppBar, Toolbar,Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
      <div>
          <AppBar>
              <Toolbar>
                  <h3>MyApp</h3>
                  <Link to="/lo">
                      <Button variant="contained">Login</Button>
                  </Link>  &nbsp;&nbsp;
                  <Link to="/si">
                      <Button variant='contained'>SignUp</Button></Link>
                  <Link to="/st">
                      <Button variant='contained'>State</Button></Link>
                  <Link to="/api">
                      <Button variant='contained'>Api</Button></Link>
                  <Link to="/wel">
                      <Button variant='contained'>Welcome</Button></Link>
                  <Link to="/cou">
                      <Button variant='contained'>Counter</Button></Link>
                  <Link to="/pr">
                      <Button variant='contained'>Product</Button></Link>
                  
              </Toolbar>
          </AppBar>
          <br /><br /><br /><br />
    </div>
  )
}

export default NavBar