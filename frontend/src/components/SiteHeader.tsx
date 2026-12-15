function SiteHeader() {
    return (
        <header className="site-header">

            <div className="site-brand">
                <img
                    src="/favicon.svg"
                    alt=""
                    className="site-logo"
                />

                <div>
                    <h1>Campus Coffee Queue</h1>

                    <p>
                        กาแฟสดสำหรับชาวมหาวิทยาลัย
                    </p>
                </div>
            </div>

        </header>
    );
}

export default SiteHeader;