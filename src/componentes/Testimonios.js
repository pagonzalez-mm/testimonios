import react from "react";
import "../hojas-de-estilos/Testimonio.css"


function Testimonio(props) {

  return(
    <div className="contenedor-testimonio">

      <img className="imagen-testimonio" src={require(`../imagenes/${props.imagen}.jpg`)} alt="foto de alejandro"></img>

      <div className="contenedor-texto-testimonio">
        <p className="nombre-testimonio"><strong>{props.nombre}</strong> en {props.pais}</p>
        <p className="cargo-testimonio">{props.profesion} en {props.categoria}</p>
        <p className="texto-testimonio">
          "{props.testimonio}""
        </p>
      </div>
      

    </div>
  );
}   

export default Testimonio;