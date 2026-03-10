import './Home.css'

function Home() {
    
    return (
        <div className="hero text-center">

      <h1 className="mb-3">Welcome to the Student Services Portal</h1>

      <p className="lead">
        This portal provides students with quick access to important
        university services and support resources.
      </p>

      <div className="row mt-5">

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Academic Support</h5>
              <p>Tutoring and academic assistance for students.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Student Records</h5>
              <p>Access enrollment records and documents.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Campus Services</h5>
              <p>Library access and other campus resources.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
    )
}
    
export default Home;