import './App.css'

function App() {
  return (
    <div className="pagina">
      <header className="encabezado">
        <h1>Descubrí Salta</h1>
        <p>Conoce el corazon de la ciudad mas hermosa del pais.</p>
      </header>

      <main className="contenido">
        <section className="informacion">
          <h2>Plaza 9 de Julio</h2>
          <p>
            La plaza 9 de Julio es una plaza pública de la ciudad de Salta, 
            ubicada en el noroeste de Argentina. La plaza lleva el nombre de 
            9 de Julio en conmemoración al día de la independencia argentina y es el sitio 
            fundacional de la ciudad.​
          </p>
          <p className="ubicacion">
            📍 Salta Capital, Argentina
          </p>
        </section>

        <section className="mapa">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.182353387353!2d-65.41286418960267!3d-24.78920860775392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc3bcaa4146a5%3A0x5858d5a81b90c139!2sPlaza%209%20de%20Julio!5e0!3m2!1ses!2sar!4v1797970563557!5m2!1ses!2sar"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            title="Mapa de Plaza 9 de Julio"
          ></iframe>
        </section>
      </main>

      <footer className="pie">
        <p>Proyecto realizado con React | Grupo 2</p>
      </footer>
    </div>
  )
}

export default App