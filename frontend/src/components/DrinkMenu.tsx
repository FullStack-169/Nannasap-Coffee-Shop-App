import { useState } from "react";

import DrinkCard from "./DrinkCard";
import { drinks } from "../data/drinks";

function DrinkMenu() {
    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const filteredDrinks = selectedCategory === "All"
        ? drinks
        : drinks.filter(
            (drink) => drink.category === selectedCategory
        );

    return (
        <section id="menu">

            <h2>เมนูเครื่องดื่ม</h2>

            <label htmlFor="category">
                เลือกประเภทเครื่องดื่ม
            </label>

            <select
                id="category"
                value={selectedCategory}
                onChange={(event) =>
                    setSelectedCategory(event.target.value)
                }
            >
                <option value="All">ทั้งหมด</option>
                <option value="Coffee">Coffee</option>
                <option value="Tea">Tea</option>
            </select>

            {filteredDrinks.length === 0 ? (

                <p className="order-empty">
                    ไม่พบเครื่องดื่มในหมวดหมู่นี้
                </p>

            ) : (

                <div className="menu-grid">

                    {filteredDrinks.map((drink) => (
                        <DrinkCard
                            key={drink.id}
                            drink={drink}
                        />
                    ))}

                </div>

            )}

        </section>
    );
}

export default DrinkMenu;