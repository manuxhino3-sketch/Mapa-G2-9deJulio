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
            src="https://maps.google.com/maps?q=Plaza%209%20de%20Julio%2C%20Salta%2C%20Argentina&z=17&output=embed"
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