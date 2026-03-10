import "./Services.css"

function Services() {

    return (

        <div>

            <h2 className="mb-4">Student Services</h2>

            <div className="row">

                <div className="col-md-6">
                    <div className="card mb-3 shadow service-card">
                        <div className="card-body">
                            <h5>Enrollment Assistance</h5>
                            <p>Help with course registration and enrollment.</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card mb-3 shadow service-card">
                        <div className="card-body">
                            <h5>Academic Advising</h5>
                            <p>Guidance from faculty advisors.</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card mb-3 shadow service-card">
                        <div className="card-body">
                            <h5>Library Access</h5>
                            <p>Digital and physical learning resources.</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card mb-3 shadow service-card">
                        <div className="card-body">
                            <h5>IT Support</h5>
                            <p>Technical support for students.</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>

    )
}

export default Services;