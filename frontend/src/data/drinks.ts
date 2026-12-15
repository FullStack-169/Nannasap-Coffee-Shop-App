import type { Drink } from "../types/drink";
import americanoImg from "../assets/Americano.png";
import latteImg from "../assets/Latte.png";
import matchaImg from "../assets/MatchaLatte.png";

export const drinks: Drink[] = [
    {
        id: "americano",
        name: "Americano",
        category: "Coffee",
        price: 55,
        description:
            "เอสเปรสโซผสมน้ำและน้ำแข็ง ให้รสชาติกาแฟที่เข้มข้นและสดชื่น",
        image: americanoImg
    },
    {
        id: "latte",
        name: "Latte",
        category: "Coffee",
        price: 65,
        description:
            "กาแฟเอสเปรสโซผสมนมสด ให้รสชาตินุ่มละมุน",
        image: latteImg
    },
    {
        id: "matcha-latte",
        name: "Matcha Latte",
        category: "Tea",
        price: 70,
        description:
            "ชาเขียวมัทฉะผสมนมสด ให้รสชาติเข้มข้นและหอมละมุน",
        image: matchaImg
    }
];