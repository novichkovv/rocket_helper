function Sidebar({ setActiveView }) {
    return (
        <div className="bg-dark text-white p-3" style={{ width: "200px" }}>
            <h4 className="mb-4">Menu</h4>
            <button
                className="btn btn-outline-light w-100 mb-2"
                onClick={() => setActiveView("table")}
            >
                Engines
            </button>
        </div>
    );
}

export default Sidebar;
