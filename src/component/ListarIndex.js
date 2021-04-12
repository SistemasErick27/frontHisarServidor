import React, { useState,useEffect } from 'react';
import '../component/ListarIndex.css'
import axios from 'axios';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { Button } from '@material-ui/core';
import SaveIcon from '@material-ui/icons/Save';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  button: {
    margin: theme.spacing(1),
  },
}));

const ListarIndex =()=> {

    const classes = useStyles();

    const [persons, setPersons] = useState([]);
    const [dato, setDato] = useState("");
    const [resul, setResul] = useState([]);
    //const [tiempo, setTiempo] = useState(true);

    useEffect(()=>{
    axios.post('api/token/',{
        "username":'Fulcrum',
        "password":'123456'
      })
      .then(
      (response)=>{
        const auth="Bearer "+response.data.access
          //console.log(auth)
        axios.get('paciente/',
        {
          headers:{Authorization : auth}
        }
        )
        .then(
          (res)=>{
            console.log(res.data)
            //const persons = res.data;
            setPersons(res.data);
            toast('se encontro pacientes')
          }
        )
        .catch(
          (res)=>{
            console.log('Error:', res)
          }
        )
      }
      )
      .catch(
        (response)=>{
          response===404 ? console.log('lo sientimos no tenemos servicios') :console.log('Error:' ,response)
        }
      )  
    },[
      //tiempo
    ])
    
    //useEffect(()=>{
      //axios.post('api/token/',{
        //  "username":'Fulcrum',
          //"password":'123456'
        //})
        //.then(
        //(response)=>{
          //const auth="Bearer "+response.data.access
            //console.log(auth)
          //axios.get('paciente/',
          //{
           // headers:{Authorization : auth}
          //}
          //)
          //.then(
            //(res)=>{
              //console.log(res.data)
              //const persons = res.data;
              //setPersons(res.data);
              //toast('hola')
            //}
          //)
          //.catch(
            //(res)=>{
              //console.log('Error:', res)
            //}
          //)
        //}
        //)
        //.catch(
          //(response)=>{
            //response===404 ? console.log('lo sientimos no tenemos servicios') :console.log('Error:' ,response)
          //}
        //)  
      //},[persons.length])

    //const notificaciones=()=>{
     // setTiempo(!tiempo)
    //}

    //setTimeout(notificaciones,4000)
    
    const filtro= (e)=>{
        setDato(e.target.value)      
        setResul(persons.filter(e => {return(e.nombres.indexOf(dato)>-1)}))
        
    }
    
    const listaTipoExamen = [
      { title: 'microbiologia', cod: 1 },
    ];
      
    

    return (
    <>
      <h1>{dato}</h1>
      <ul>
        <Autocomplete
          id="paciente"
          options={persons}
          getOptionLabel={(option) =>option.nombres+" "+option.ape_pat+" "+option.ape_mat}
          style={{ width: 400 }}
          renderInput={(params) => <TextField {...params} label="Paciente" variant="outlined" />}
        />
        <Autocomplete
          id="tipo_examen"
          options={listaTipoExamen}
          getOptionLabel={(option) => option.title}
          style={{ width: 400 }}
          renderInput={(params) => <TextField {...params} label="Tipo de Examen" variant="outlined" />}
        />
        <div className="containerFirts">
          <input
          name="archivo_examen" 
          type="file"
          autoComplete="off"
          placeholder= "paciente"
          onChange={(e)=>filtro(e)}
          >
          </input>
          { persons.map((person, i) =>
          <li key={i}>{person.nombres}</li>
          )}
        </div>
        <Button
          variant="contained"
          color="primary"
          size="large"
          className={classes.button}
          startIcon={<SaveIcon />}
          >
        Guardar
        </Button>
        <div>
          <ToastContainer></ToastContainer>
        </div>
        <div className="container"> 
          <div>
          { resul.map((resul, i) =>
          <li key={i}>Nombre: {resul.nombres} {resul.ape_pat} {resul.ape_mat}</li>
          )}
          </div>
          <div>
          { resul.map((resul, i) =>
          <li key={i}>{resul.nombres}</li>
          )}
          </div>
        </div>
      </ul>
    </>
    )
}

export default ListarIndex;