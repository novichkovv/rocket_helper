import React, {useCallback, useEffect, useState} from "react";
import {FileRejection, useDropzone} from "react-dropzone";
import {GetEngine, SaveEngine, UpdateEngine } from "../../../wailsjs/go/main/App";

type Props = {
    setActiveView: (view: string) => void;
    editEngineId: number | null;
};

function FormView({ setActiveView, editEngineId }: Props) {
    const [formData, setFormData] = useState({
        name: "",
        length: "",
        weight: "",
        description: "",
        diameter: "",
        delays: "",
        propellant_weight: "",
        manufacturer: "",
    });

    const [file, setFile] = useState<File | null>(null);
    const [fileError, setFileError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [hasCsv, setHasCsv] = useState(false);
    const [engineHasCsv, setEngineHasCsv] = useState(false);
    const [propellerWeightError, setPropellerWeightError] = useState(false);

    useEffect(() => {
        if (!editEngineId) return;
        (async () => {
            try {
                const data = await GetEngine(editEngineId);
                setFormData(data);
                if (data.fileName) {
                    setHasCsv(true);
                    setEngineHasCsv(true);
                }
            } catch (err) {
                console.error("Failed to load engine", err);
            }
        })();
    }, [editEngineId]);

    const updateField = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (!acceptedFiles || acceptedFiles.length === 0) return;

        const f = acceptedFiles[0];

        if (!/\.csv$/i.test(f.name)) {
            setFile(null);
            setFileError("Only .csv files are allowed.");
            return;
        }

        setFile(f);
        setFileError(null);
        setMessage(null);
    }, []);

    const onDropRejected = useCallback((rejections: FileRejection[]) => {
        const reasons = rejections
            .flatMap(r => r.errors.map(e => e.message))
            .filter(Boolean)
            .join(", ");

        const errText = reasons || "File rejected. Only .csv allowed.";
        setFile(null);
        setFileError(errText);
        setMessage(null);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        onDropRejected,
        multiple: false,
        maxFiles: 1,
        accept: {
            "text/csv": [".csv"],
        },
        onDragEnter: undefined,
        onDragOver: undefined,
        onDragLeave: undefined
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        setFileError(null);

        if (hasCsv && !engineHasCsv) {
            if (!file) {
                setFileError("Please upload a .csv file.");
                setLoading(false);
                return;
            }
            if (!/\.csv$/i.test(file.name)) {
                setFileError("Uploaded file is not a .csv.");
                setLoading(false);
                return;
            }
        }

        try {
            const payload: any = { ...formData };
            if(payload.propellant_weight >= payload.weight) {
                setPropellerWeightError(true);
                return;
            }
            if (hasCsv && file) {
                let csv=  await file.text();
                csv = csv.replaceAll(',', ' ');
                payload.FileName = csv;
            }
            let res: string;
            if(editEngineId) {
                res = await UpdateEngine(editEngineId, payload)
            } else {
                res = await SaveEngine(payload);
            }
            setMessage(String(res));
            if (setActiveView) {
                setActiveView("table");
            }
        } catch (err: any) {
            setMessage("Error: " + (err?.message ?? String(err)));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex flex-column h-100">
            <div className="card flex-grow-1 d-flex flex-column">
                <div className={"card-header"}>
                    <div className="d-flex justify-content-between align-items-center">
                        <h2>{editEngineId ? "Update" : "Create"} Engine</h2>
                        <button
                            type="button"
                            className="btn btn-outline-light"
                            onClick={() => setActiveView("table")}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
                <div className="card-body">
                    <form className="d-flex flex-column" onSubmit={handleSubmit}>
                        <div className="flex-grow-1">
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="manufacturer">Manufacturer*</label>
                                    <input className="form-control" type="text" id="manufacturer" name="manufacturer" required value={formData.manufacturer} onChange={updateField} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="name">Name*</label>
                                    <input className="form-control" type="text" id="name" name="name" required value={formData.name} onChange={updateField} />
                                </div>
                            </div>
                            <div className="row mb-5">
                                <div className="col-md-3"  title="Engine Length">
                                    <label className="form-label" htmlFor="length">Length (mm)*</label>
                                    <input className="form-control" type="text" id="length" name="length" required value={formData.length} onChange={updateField} />
                                </div>

                                <div className="col-md-2" title="Engine Weight">
                                    <label className="form-label" htmlFor="weight">Weight (g)*</label>
                                    <input className="form-control" type="text" id="weight" name="weight" required value={formData.weight} onChange={updateField} />
                                </div>
                                <div className="col-md-2" title={"Engine Outer Diameter"}>
                                    <label className="form-label" htmlFor="diameter">D (mm)*</label>
                                    <input className="form-control" type="text" id="diameter" name="diameter" required value={formData.diameter} onChange={updateField} />
                                </div>

                                <div className="col-md-2"  title="Parachute Charge Activation Delay">
                                    <label className="form-label" htmlFor="delays">Delay (s)*</label>
                                    <input className="form-control" type="text" id="delays" name="delays" required value={formData.delays} onChange={updateField} />
                                </div>

                                <div className="col-md-3" title="Propellant Weight">
                                    <label className="form-label" htmlFor="propellant_weight">Propellant Weight (g)*</label>
                                    <input className="form-control" type="text" id="propellant_weight" name="propellant_weight" required value={formData.propellant_weight} onChange={updateField} />
                                    {propellerWeightError && <div className="text-danger mt-2">Propeller weight must be less than engine weight</div>}
                                </div>
                            </div>
                            <div className="row mb-3" title="You can upload your CSV file with results of measuring the engine torque later, if you haven't tested it yet">
                                <div className="col-md-12">
                                    <div className="form-check mb-3 d-flex align-items-center">

                                        <label className="form-check-label" htmlFor="hasCsv">
                                            <input
                                                className="form-check-input me-2"
                                                type="checkbox"
                                                id="hasCsv"
                                                checked={hasCsv}
                                                onChange={(e) => setHasCsv(e.target.checked)}
                                            />
                                            I have CSV file with torque test data
                                        </label>
                                    </div>
                                </div>
                                {hasCsv && (
                                    <div>
                                        <div className="col-md-12 mb-3">
                                            <label className="form-label">Upload Torque measurement CSV File</label>
                                            <div
                                                {...getRootProps()}
                                                className={` rounded p-4 text-center csv-dropbox ${isDragActive ? "bg-light" : ""}`}
                                                style={{ cursor: "pointer" }}
                                            >
                                                <input name="csv_file" accept=".csv,text/csv" {...getInputProps()} />
                                                {file ? (
                                                    <p>📄 {file.name}</p>
                                                ) : (
                                                    <p>Drag & drop a csv file here, or click to select</p>
                                                )}
                                            </div>
                                            {fileError && <div className="text-danger mt-2">{fileError}</div>}
                                        </div>
                                    </div>
                                )}
                                <div className="row mb-5" title="This section is entirely for your free will">
                                    <div className="col-md-12">
                                        <label className="form-label" htmlFor="description">Description</label>
                                        <textarea className="form-control" id="description" placeholder={"Up to you what to put here"} name="description" value={formData.description} onChange={updateField}></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row mb-3">
                            <div className="mb-3 row">
                                {message && <div className="alert alert-info">{message}</div>}
                            </div>
                            <div className="row mb-3">
                                <button
                                    className="btn create-btn w-100"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? editEngineId ? "Updating.." : "Creating.." : editEngineId ? "Update" : "Create"}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default FormView;
