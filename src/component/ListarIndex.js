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
    const [paciente, setPaciente] = useState(null);
    const [tipoexamen, setTipoexamen]= useState(null);
    //const [valuePaciente, setValuePaciente]= useState(null);
    //const [inputValuePaciente, setInputValuePaciente]= useState("");
    //const [resul, setResul] = useState([]);
    //const [tiempo, setTiempo] = useState(true);
    const [desBoton, setDesBoton] = useState(true)
    const [dat, setDat] = useState([])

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

    //let dat
    const filtro= (e)=>{
      setDat(e.target.files)
      //console.log(e.target.files+"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"+dat[0])
        //setResul(persons.filter(e => {return(e.nombres.indexOf(dato)>-1)}))
        
    }

    const enviar= async ()=>{
      let examendatos = new FormData();
      
      if(dat[0]!=null){ 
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
            (res)=> {
            toast.success("datos ingresados exitosamente", {autoCLose: 2000})
            setTimeout(()=> {window.location.reload(true)}, 2000)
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
      }else{
        toast.error("¡Ingrese un resultado escaneado!", {
          position: toast.POSITION.TOP_CENTER
        });
      }
        
    }
    
    const validar=()=>{
       //alert(paciente+tipoexamen+dat)
       if(paciente!==null&tipoexamen!==null){
        setDesBoton(false)
       }
    }
    
    const listaTipoExamen = [
      { title: 'microbiologia', cod: 1 },
      { title: 'urocultivo', cod: 2 },
    ];
      
    

    return (
    <>
      <div>
      <div>
      <label 
      style={{color: '#5C59A4',marginRight: 10, borderWidth: 12 }}
      >Igresar Resultados de Laboratorio  
      </label>
      </div>
      <div className="autocomplete">
        <Autocomplete
          id="paciente"
          options={persons}
          getOptionLabel={(option) =>option.nombres+" "+option.ape_pat+" "+option.ape_mat}
          onChange={(e, value)=>{if(value!=null){setPaciente(value.url);validar()}else{setPaciente(value);setDesBoton(true)}}}
          style={{ width: 440, backgroundColor: '#ffffff', borderRadius: 5}}
          renderInput={(params) => <TextField {...params} label="Paciente" variant="outlined" />}
        />
        </div>
        <div className="autocomplete">
        <Autocomplete
          id="tipo_examen"
          options={listaTipoExamen}
          getOptionLabel={(option) => option.title}
          onChange={(e, value)=>{if(value!=null){setTipoexamen(value.title);validar()}else{setTipoexamen(value);setDesBoton(true)}}}
          style={{ width: 440, backgroundColor: '#ffffff', borderRadius: 5}}
          renderInput={(params) => <TextField {...params} label="Tipo de Examen" variant="outlined" />}
        />
        </div>
        <div className="containerFirts">
          <input
          name="archivo_examen" 
          type="file"
          autoComplete="off"
          placeholder= "paciente"
          onChange={(e)=>{filtro(e);validar()}}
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
          disabled={desBoton}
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
      </div>
    </>
    )
}

export default ListarIndex;