
import { useEffect, useState } from "react";
import SiteHeader from "./components/SiteHeader";
import SiteNavigation from "./components/SiteNavigation";
import DrinkMenu from "./components/DrinkMenu";
import OrderForm from "./components/OrderForm";
import OrderList from "./components/OrderList";
import type { Order, OrderFormData } from "./types/order";
import {
    getOrders,
    createOrder,
    getOrderByNumber,
} from "./services/orderApi";
import { drinks } from "./data/drinks";
import "./App.css";

const statusLabels: Record<Order["status"], string> = {
    Pending: "รอดำเนินการ",
    Preparing: "กำลังเตรียม",
    Completed: "เสร็จสิ้น",
};

function App() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchOrderNumber, setSearchOrderNumber] = useState("");
    const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
    const [searchError, setSearchError] = useState("");
    const [isSearching, setIsSearching] = useState(false);

    // Load orders from the backend
    useEffect(() => {
        const loadOrders = async () => {
            try {
                const data = await getOrders();
                setOrders(data);
            } catch (error) {
                setError(
                    error instanceof Error && error.message === "Failed to fetch"
                        ? "ไม่สามารถเชื่อมต่อกับระบบได้ กรุณาลองใหม่อีกครั้ง"
                        : error instanceof Error
                            ? error.message
                            : "ไม่สามารถโหลดรายการคำสั่งซื้อได้"
                );
            } finally {
                setIsLoading(false);
            }
        };

        loadOrders();
    }, []);

    // Create a new order through the backend API
    const handleAddOrder = async (formData: OrderFormData) => {
        try {
            setError("");

            const savedOrder = await createOrder(formData);

            setOrders((previousOrders) => [
                savedOrder,
                ...previousOrders,
            ]);

            return savedOrder;
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to create order"
            );

            throw error;
        }
    };

    // Search for an order through the backend API
    const handleSearchOrder = async () => {
        const orderNumber = searchOrderNumber.trim();

        if (!orderNumber) {
            setSearchError("กรุณากรอกหมายเลขคำสั่งซื้อ");
            setSearchedOrder(null);
            return;
        }

        try {
            setIsSearching(true);
            setSearchError("");
            setSearchedOrder(null);

            const order = await getOrderByNumber(orderNumber);

            setSearchedOrder(order);
        } catch {
            setSearchError("ไม่พบหมายเลขคำสั่งซื้อนี้ กรุณาตรวจสอบอีกครั้ง");
        } finally {
            setIsSearching(false);
        }
    };

    // Find drink information for the searched order
    const getDrinkInfo = (drinkKey: string) => {
        const foundDrink = drinks.find(
            (drink) =>
                drink.id.toLowerCase() === drinkKey.toLowerCase() ||
                drink.name.toLowerCase() === drinkKey.toLowerCase()
        );

        return {
            name: foundDrink ? foundDrink.name : drinkKey,
            image: foundDrink
                ? foundDrink.image
                : "https://images.unsplash.com/photo-1534778101976-62847782c213?w=200&q=80",
        };
    };

    const searchedDrink = searchedOrder
        ? getDrinkInfo(searchedOrder.drinkId)
        : null;

    return (
        <>
            <SiteHeader />
            <SiteNavigation />

            <main className="page-content">
                <DrinkMenu />

                <section id="track-order" className="order-search">
                    <h2>ติดตามคำสั่งซื้อ</h2>

                    <div className="order-search-form">
                        <input
                            type="text"
                            placeholder="กรอกหมายเลขคำสั่งซื้อ"
                            value={searchOrderNumber}
                            onChange={(event) => {
                                setSearchOrderNumber(event.target.value);
                                setSearchError("");
                                setSearchedOrder(null);
                            }}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    handleSearchOrder();
                                }
                            }}
                        />

                        <button
                            type="button"
                            onClick={handleSearchOrder}
                            disabled={isSearching}
                        >
                            {isSearching ? "กำลังค้นหา..." : "ค้นหา"}
                        </button>
                    </div>

                    {searchError && (
                        <p role="alert" className="error-message">
                            {searchError}
                        </p>
                    )}

                 
                    {searchedOrder && searchedDrink && (
                        <div className="order-grid">
                            <article className="order-card searched-order">
                                <div className="order-card-header">
                                    <span className="order-id">
                                        {searchedOrder.orderNumber}
                                    </span>
                    
                                    <span
                                        className={`status-badge status-${searchedOrder.status.toLowerCase()}`}
                                    >
                                        {statusLabels[searchedOrder.status]}
                                    </span>
                                </div>
                    
                                <div className="order-product">
                                    <img
                                        className="order-drink-image"
                                        src={searchedDrink.image}
                                        alt={searchedDrink.name}
                                    />
                    
                                    <div>
                                        <h3>{searchedOrder.customerName}</h3>
                    
                                        <p className="order-drink">
                                            {searchedDrink.name}
                                        </p>
                                    </div>
                                </div>
                    
                                <div className="order-details">
                                    <p>
                                        <span>จำนวน</span>
                                        <strong>
                                            {searchedOrder.quantity} แก้ว
                                        </strong>
                                    </p>
                    
                                    <p>
                                        <span>หมายเหตุ</span>
                                        <strong>
                                            {searchedOrder.note || "-"}
                                        </strong>
                                    </p>
                                </div>
                            </article>
                        </div>
                    )}

                </section>

                {error && (
                    <p role="alert" className="error-message">
                        {error}
                    </p>
                )}

                {isLoading ? (
                    <p>Loading orders...</p>
                ) : (
                    <>
                        <OrderForm onAddOrder={handleAddOrder} />

                        <OrderList
                            orders={orders}
                            setOrders={setOrders}
                        />
                    </>
                )}
            </main>
        </>
    );
}

export default App;
