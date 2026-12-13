
import type { Drink } from "../types/drink";

export const drinks: Drink[] = [
    {
        id: "americano",
        name: "Americano",
        category: "Coffee",
        price: 55,
        description:
            "เอสเปรสโซผสมน้ำและน้ำแข็ง ให้รสชาติกาแฟที่เข้มข้นและสดชื่น"
    },
    {
        id: "latte",
        name: "Latte",
        category: "Coffee",
        price: 65,
        description:
            "กาแฟเอสเปรสโซผสมนมสด ให้รสชาตินุ่มละมุน"
    },
    {
        id: "matcha-latte",
        name: "Matcha Latte",
        category: "Tea",
        price: 70,
        description:
            "ชาเขียวมัทฉะผสมนมสด ให้รสชาติเข้มข้นและหอมละมุน"
    }
];
