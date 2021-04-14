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
    //const [dato, setDato] = useState('');
    const [paciente, setPaciente] = useState("");
    const [tipoexamen, setTipoexamen]= useState([]);
    //const [valuePaciente, setValuePaciente]= useState(null);
    //const [inputValuePaciente, setInputValuePaciente]= useState("");
    //const [resul, setResul] = useState([]);
    //const [tiempo, setTiempo] = useState(true);

    useEffect(()=>{
    axios.post('api/token/',{
        "username":'cnsr',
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
            //console.log(res.data)
            //const persons = res.data;
            setPersons(res.data);
            //toast('se encontro pacientes')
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
        //  "username":'cnsr',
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

    let dat
    const filtro= (e)=>{
      dat = e.target.files    
      //console.log(e.target.files+"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"+dat[0])
        //setResul(persons.filter(e => {return(e.nombres.indexOf(dato)>-1)}))
        
    }

    const enviar= async ()=>{
      let examendatos = new FormData();
      examendatos.append('archivo_exam', dat[0]);
      examendatos.append('paciente', paciente);
      examendatos.append('estado_lectura', '0');
      examendatos.append('tipo_exam', tipoexamen);

      await axios.post('api/token/',{
        "username":'cnsr',
        "password":'123456'
      })
      .then(
      (response)=>{
        const auth="Bearer "+response.data.access
        //console.log(auth)
        axios.post('examen/',
        examendatos,
        {
          headers:{Authorization : auth, 'Content-Type': 'multipart/form-data'}
        }
        )
        .then(
          (res)=>{
            toast.success("datos ingresados exitosamente")
            //window.location.reload(false)
          }
        )
        .catch(
          (res)=>{
            console.log('Error1:', res)
          }
        )
      }
      )
      .catch(
        (response)=>{
          response===404 ? console.log('lo sientimos no tenemos servicios') :console.log('Error2:' ,response)
        })
    
    }
    
    
    const listaTipoExamen = [
      { title: 'microbiologia', cod: 1 },
    ];
      
    

    return (
    <>
      <ul>
        <div className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 py-2">
        <Autocomplete
          id="paciente"
          options={persons}
          getOptionLabel={(option) =>option.nombres+" "+option.ape_pat+" "+option.ape_mat}
          onChange={(e, value)=>{if(value!=null){setPaciente(value.url)}else{setPaciente(value)}}}
          style={{ width: 400, backgroundColor: '#ffffff', borderRadius: 5}}
          renderInput={(params) => <TextField {...params} label="Paciente" variant="outlined" />}
        />
        </div>
        <div className="autocomplete">
        <Autocomplete
          id="tipo_examen"
          options={listaTipoExamen}
          getOptionLabel={(option) => option.title}
          onChange={(e, value)=>{if(value!=null){setTipoexamen(value.title)}else{setTipoexamen(value)}}}
          style={{ width: 400, backgroundColor: '#ffffff', borderRadius: 5}}
          renderInput={(params) => <TextField {...params} label="Tipo de Examen" variant="outlined" />}
        />
        </div>
        <div className="containerFirts">
          <input
          name="archivo_examen" 
          type="file"
          autoComplete="off"
          placeholder= "paciente"
          onChange={(e)=>filtro(e)}
          style={{height: 25, width: 400, backgroundColor: '#ffffff', borderRadius: 5, color: 'black'}}
          >
          </input>
          {/*{ persons.map((person, i) =>
          <li key={i}>{person.nombres}</li>
          )}*/}
        </div>
        <div className="autocomplete">
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={enviar}
          className={classes.button}
          startIcon={<SaveIcon />}
          >
        Guardar
        </Button>
        </div>
        <div>
          <ToastContainer></ToastContainer>
        </div>
        {/*<div className="container"> 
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
        </div>*/}
      </ul>
    </>
    )
}

export default ListarIndex;