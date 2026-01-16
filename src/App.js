import './App.css';
import Testimonio from "../src/componentes/Testimonios"




function App() {
  return (
    <div className="App">

      <div className="contenedor-proncipal"> 
      <h1>Estos son Jovenes Promesas y otros jugadores</h1>
      <Testimonio 
      nombre="Alejandro Mejias"
      pais="Boston"
      imagen="jugador4"
      profesion="Futbolista"
      categoria="tercera division"
      testimonio={
      <>
      Siempre soñé con jugar en el mejor club de la liga y gracias a <strong>Messi</strong> lo logré.
      Espero hacer un <strong>buen papel</strong>.
      </>
  }
/>

      <Testimonio 
      nombre="Pedro Visquel"
      pais="Armeria"
      imagen="jugador1"
      profesion="Futbolista"
      categoria="segunda division"
      testimonio="En este momento de mi carrera ahora como jugador de Armeria, puedo realizar mis sueños de ayudar a toda la familia"
      />
      <Testimonio 
      nombre="Camilo Cabello"
      pais="Madrid"
      imagen="jugador3"
      profesion="Futbolista"
      categoria="primera division"
      testimonio="Hola soy un jugador perfecto para esta plantilla puedo jugar en casi cualquier zona del campo y tambien soy muy versatil"
      />
      </div>
    </div>
  );
}




export default App;
