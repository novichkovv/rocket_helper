import {useState} from 'react';
import './App.css';
import TableView from "./views/EngGenerator/TableView.js";
import FormView from "./views/EngGenerator/EngineFormView.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
    const [activeView, setActiveView] = useState("table");
    const [rows, setRows] = useState([]);
    const [editEngineId, setEditEngineId] = useState(null);

    const addRow = (row) => setRows([...rows, row]);

    return (
        <div className="d-flex flex-column vh-100">
            {/*<header className="p-2 d-flex align-items-center justify-content-between">*/}
            {/*    <h4 className="m-0">Open Rocket</h4>*/}
            {/*</header>*/}
            <main className="flex-grow-1 d-flex flex-column p-4" style={{ overflow: "auto" }}>
                {activeView === "table" && (
                    <TableView
                        rows={rows}
                        setActiveView={setActiveView}
                        setEditEngineId={setEditEngineId}
                    />
                )}
                {activeView === "form" && (
                    <FormView
                        addRow={addRow}
                        setActiveView={setActiveView}
                        editEngineId={editEngineId}
                    />
                )}
            </main>
            <ToastContainer position="top-right" autoClose={3000} />
        </div>

    )
}

export default App
