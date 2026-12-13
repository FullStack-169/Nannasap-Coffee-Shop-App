
import SiteHeader from "./components/SiteHeader";
import SiteNavigation from "./components/SiteNavigation";
import DrinkMenu from "./components/DrinkMenu";
import OrderForm from "./components/OrderForm";

import "./App.css";

function App() {

    return (
        <>
            <SiteHeader />

            <SiteNavigation />

            <main className="page-content">

                <DrinkMenu />

                <OrderForm />

            </main>

            <footer className="site-footer">

                <p>
                    Campus Coffee Queue
                </p>

                <p>
                    Fresh Coffee for University Students
                </p>

            </footer>
        </>
    );
}

export default App;
