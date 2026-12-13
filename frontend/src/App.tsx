
import SiteHeader from "./components/SiteHeader";
import SiteNavigation from "./components/SiteNavigation";
import DrinkMenu from "./components/DrinkMenu";
import OrderForm from "./components/OrderForm";
import OrderList from "./components/OrderList";

import "./App.css";

import { useState } from "react";

import type { Order, OrderFormData } from "./types/order";
import { mockOrders } from "./data/mockOrders";

function App() {

    const [orders, setOrders] = useState<Order[]>(mockOrders);

    function handleAddOrder(formData: OrderFormData) {

        const drinkNames: Record<string, string> = {
            "americano": "Americano",
            "latte": "Latte",
            "matcha-latte": "Matcha Latte"
        };

        const newOrder: Order = {
            id: `ORD${Date.now()}`,
            customerName: formData.customerName,
            drinkId: drinkNames[formData.drinkId] ?? formData.drinkId,
            quantity: formData.quantity,
            note: formData.note,
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        setOrders((currentOrders) => [
            ...currentOrders,
            newOrder
        ]);
    }

    return (
        <>
            <SiteHeader />

            <SiteNavigation />

            <main className="page-content">

                <DrinkMenu />

                <OrderForm onAddOrder={handleAddOrder} />

                <OrderList
                    orders={orders}
                    setOrders={setOrders}
                />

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
