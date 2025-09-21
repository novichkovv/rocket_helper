import { useState } from "react";
import { SaveEngine } from "../../wailsjs/go/main/App.js";

function FormView({ setActiveView }) {
    const [formData, setFormData] = useState({
        name: "",
        length: "",
        weight: "",
        description: "",
        diameter: "",
        delays: "",
        propellant_weight: "",
        manufacturer: "ENRockets",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const updateField = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            const res = await SaveEngine(formData);
            setMessage(res);
            // go back to table view after saving
            if (setActiveView) setActiveView("table");
        } catch (err) {
            setMessage("Error: " + err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div><h2 className="mb-3">Create Engine</h2></div>
                <div>
                    <button
                        className="btn btn-outline-dark"
                        onClick={() => setActiveView("table")}>
                        <span className="bg-secondary"></span> Cancel
                    </button>
                </div>
            </div>
            {message && <div className="alert alert-info">{message}</div>}
            <form className="row" onSubmit={handleSubmit}>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label className="form-label" htmlFor="name">Name</label>
                        <input className="form-control" type="text" id="name" name="name" required value={formData.name} onChange={updateField} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="length">Length (mm)</label>
                        <input className="form-control" type="text" id="length" name="length" required value={formData.length} onChange={updateField} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="weight">Weight (g)</label>
                        <input className="form-control" type="text" id="weight" name="weight" required value={formData.weight} onChange={updateField} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="description">Description</label>
                        <textarea className="form-control" id="description" name="description" required value={formData.description} onChange={updateField}></textarea>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label className="form-label" htmlFor="diameter">Diameter (mm)</label>
                        <input className="form-control" type="text" id="diameter" name="diameter" required value={formData.diameter} onChange={updateField} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="delays">Delays (s)</label>
                        <input className="form-control" type="text" id="delays" name="delays" required value={formData.delays} onChange={updateField} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="propellant_weight">Propellant Weight (g)</label>
                        <input className="form-control" type="text" id="propellant_weight" name="propellant_weight" required value={formData.propellant_weight} onChange={updateField} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="manufacturer">Manufacturer</label>
                        <input className="form-control" type="text" id="manufacturer" name="manufacturer" required value={formData.manufacturer} onChange={updateField} />
                    </div>
                </div>

                <div className="col-md-12">
                    <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default FormView;
