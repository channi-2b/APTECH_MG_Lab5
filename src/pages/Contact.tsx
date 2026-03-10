import { useState } from "react";
import "./Contact.css"

function Contact() {

    const [showAlert, setShowAlert] = useState(false);

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault(); // prevents page reload
        setShowAlert(true);
    };


    return (

        <div>

            <h2>Contact Student Services</h2>

            {showAlert && (
                <div className="alert alert-success">
                    Message sent successfully!
                </div>
            )}

            <form className="mt-3" onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" />
                </div>

                <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea className="form-control"></textarea>
                </div>

                <button className="btn btn-primary">Send Message</button>

            </form>

        </div>

    )
}

export default Contact;