import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Card from '@mui/material/Card';
import { AuthContext } from '../contexts/AuthContext';
import Snackbar from '@mui/material/Snackbar';



const theme = createTheme();

export default function Authentication() {
   const [username, setUsername] = React.useState();
   const [name, setName] = React.useState();
   const [password, setPassword] = React.useState();
   const [error, setError] = React.useState();
   const [message, setMessage] = React.useState();

   const [formState, setFormState] = React.useState(0);

   const [open, setOpen] = React.useState(false);

   const {handleRegister, handleLogin} = React.useContext(AuthContext);

   let handleAuth = async()=>{
    try{
      if(formState === 0){
        let result = await handleLogin(username,password)
      }
      if(formState === 1){
        let result = await handleRegister(name, username, password);
        setUsername('');
        setPassword("");
        setName('');
        console.log(result);
        setMessage(result);
        setOpen(true);

      }
    }catch(err){
      let message =(err.response.data.message);
      setError(message);
    }
   }






  return (
    <ThemeProvider theme={theme}>
      <Grid container component="main" xs={8} sm={8} md={8} sx={{ display:'flex', justifyContent:'center',alignItems:'center', height: '100vh' }}>
        <CssBaseline />
        
        <Grid item xs={8} sm={8} md={8} component={Paper} elevation={6} sx={{maxWidth: 500}} square>
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
             
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
              <LockOutlinedIcon />
            </Avatar>

            <div>
              <Button variant={formState === 0 ? "contained":""} onClick={()=>{setFormState(0)}}>Sign In</Button>
              <Button variant={formState === 1 ? "contained":""} onClick={()=>{setFormState(1)}}>Sign Up</Button>
            </div>
            
            <Box component="form" noValidate  sx={{ mt: 1}}>
              {formState === 1?
              <TextField
                margin="normal"
                required
                onChange={(e)=>setName(e.target.value)}
                fullWidth
                value={name}
                id="fullname"
                label="Fullname"
                name="fullname"
                autoFocus
              /> : <></> }
              <TextField
                margin="normal"
                required
                onChange={(e)=>setUsername(e.target.value)}
                fullWidth
                value={username}
                id="username"
                label="Username"
                name="username"
                autoFocus
              />
              <TextField
                margin="normal"
                required
                value={password}
                fullWidth
                onChange={(e)=>setPassword(e.target.value)}
                name="password"
                label="Password"
                type="password"
                id="password"
              />

              <p style={{color:'red'}}>{error}</p>
              
              <Button
                type="button"
                fullWidth
                variant="contained"
                onClick={handleAuth}
                sx={{ mt: 3, mb: 2 }}
              >
                {formState === 0 ? "Sign In" : "Sign Up"}
              </Button>
              <Grid container>
              </Grid>
              
            </Box>
          </Box>
        </Grid>
      </Grid>

      <Snackbar
      open={open}
      autoHideDuration={4000}
      message={message}
      />
    </ThemeProvider>
  );
}