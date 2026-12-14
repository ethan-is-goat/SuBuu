function Topbar({ search, setSearch }) {
    return (
        <header className="topbar">
            <div className="searchBarSt">
                <input type="text" placeholder="Search..." value={search || ''} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="userProfile">
                <div className="avatar">A</div>
                <span className="username">Admin user</span>
            </div>
        </header>
    );
}
export default Topbar;