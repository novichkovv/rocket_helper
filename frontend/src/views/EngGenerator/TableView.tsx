import { useState, useEffect } from "react";
import {ListEngines, DeleteEngine, SaveFileFromString, GenerateDownloadEngineFile} from "../../../wailsjs/go/main/App";
import { toast } from "react-toastify";
import {CloudDownload, PencilFill, TrashFill} from "react-bootstrap-icons";

function TableView({setActiveView, setEditEngineId}) {
    const [engines, setEngines] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [confirmId, setConfirmId] = useState<number | null>(null);

    useEffect(() => {
        let ignore = false;
        (async () => {
            try {
                setLoading(true);
                const res = await ListEngines();
                if (!ignore) {
                    setEngines(res);
                }
            } catch (err: any) {
                if (!ignore) {
                    setError(err?.message ?? String(err));
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        })();

        return () => {
            ignore = true;
        };
    }, []);

    const requestDelete = (id: number) => {
        setConfirmId(id);
    };

    const handleConfirmDelete = async () => {
        if (confirmId === null) return;
        try {
            await DeleteEngine(confirmId);
            setEngines((prev) => prev.filter((e) => e.id !== confirmId));
        } catch (err: any) {
            alert("Failed to delete engine: " + (err?.message ?? String(err)));
        } finally {
            setConfirmId(null);
        }
    };

    const handleEdit = (id: number) => {
        setEditEngineId(id);
        setActiveView("form", id);
    };

    const handleDownload = async (id: number) => {

        try {
            const file_content = await GenerateDownloadEngineFile(id);
            const result = await SaveFileFromString(file_content, "engine");
            if (result) {
                const res_arr = result.split('/');
                res_arr.pop();
                toast.success(`✅ File is at ${result}`);
            } else {
                toast.info("ℹ️ File saving cancelled by user.");
            }
        } catch (err: any) {
            toast.error("❌ Failed to generate .eng file: " + (err?.message ?? String(err)));
        }
    };


    if (loading) return <div>Loading engines…</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div><h2 className="mb-0">My Engines</h2></div>
                <div>
                    <button
                        className="btn create-btn"
                        onClick={() => {
                            setEditEngineId(null);
                            setActiveView("form");
                        }}
                    >
                        Create Engine
                    </button>
                </div>
            </div>
            <div className="engine-table">
                {null === engines || engines.length === 0 ? (
                    <tr>
                        <td colSpan={4} className="text-center">Create your first engine</td>
                    </tr>
                ) : (
                    engines.map(engine => (
                        <div className={"engine-row d-flex justify-content-between align-items-center"} key={engine.id}>
                            <div className="engine-name-block" onClick={() => handleEdit(engine.id)}>
                                <span className={"manufacturer"}>{engine.manufacturer}</span>
                                <span className={"engine-name"}>{engine.name}</span>
                            </div>
                            <div className="engine-buttons-block gap-2">
                                <button
                                    className="edit-btn"
                                    onClick={() => handleEdit(engine.id)}
                                >
                                    <PencilFill />
                                </button>
                                <button
                                    className="delete-btn"
                                    onClick={() => requestDelete(engine.id)}
                                >
                                    <TrashFill />
                                </button>
                                {engine.fileName ? (
                                    <button
                                        className="btn btn-sm download-btn btn-no-border"
                                        onClick={() => handleDownload(engine.id)}
                                    >
                                        <CloudDownload />
                                        <i className="bi bi-cloud-download"></i>
                                        .eng
                                    </button>
                                ) : (
                                    <span className="no-csv" title={"To Download .eng file you need to upload a CSV file with Engine Test Stand results"}>No CSV</span>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
            {confirmId !== null && (
                <div className="modal show d-block" tabIndex={-1}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header" data-bs-theme="dark">
                                <button type="button" className="btn-close" onClick={() => setConfirmId(null)} />
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this engine?</p>
                            </div>
                            <div className="modal-footer justify-content-center">
                                <button className="btn create-btn" onClick={() => setConfirmId(null)}>Cancel</button>
                                <button className="btn danger-btn" onClick={handleConfirmDelete}>Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TableView;
