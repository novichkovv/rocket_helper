import {useState} from 'react';
import logo from './assets/images/logo-universal.png';
import './App.css';
import {Greet} from "../wailsjs/go/main/App";
import Sidebar from "./components/Sidebar";
import TableView from "./views/TableView";
import FormView from "./views/EngineFormView";

function App() {
    const [resultText, setResultText] = useState("Please go fuck yourself 🖕");
    const [name, setName] = useState('');
    const updateName = (e) => setName(e.target.value);
    const updateResultText = (result) => setResultText(result);

    function greet() {
        Greet(name).then(updateResultText);
    }

    const [activeView, setActiveView] = useState("table"); // "table" or "form"
    const [rows, setRows] = useState([]);

    const addRow = (row) => setRows([...rows, row]);

    return (
        <div className="d-flex vh-100">
            <Sidebar setActiveView={setActiveView} />

            <div className="flex-grow-1 p-4">
                {activeView === "table" && (
                    <TableView rows={rows} setActiveView={setActiveView} />
                )}
                {activeView === "form" && <FormView addRow={addRow} />}
            </div>
        </div>
    )
}

export default App
