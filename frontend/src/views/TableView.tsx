function TableView({ rows, setActiveView }) {
    // @ts-ignore
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div><h2 className="mb-0">Engines</h2></div>
                <div>
                    <button
                        className="btn btn-outline-dark"
                        onClick={() => setActiveView("form")}
                    >
                        Create Engine
                    </button>
                </div>
            </div>

            <table className="table table-striped table-bordered">
                <thead className="table-light">
                <tr>
                    <th>Manufacturer</th>
                    <th>Name</th>
                    <th>Diameter (mm)</th>
                    <th>length (mm)</th>
                    <th>Weight (g)</th>
                    <th>Propellant Weight (g)</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {rows.length === 0 ? (
                    <tr>
                        <td className="text-center" colSpan={7}>
                            No data yet
                        </td>
                    </tr>
                ) : (
                    rows.map((row, i) => (
                        <tr key={i}>
                            <td>{row.name}</td>
                            <td>{row.value}</td>
                            <td>{row.value}</td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
}

export default TableView;
