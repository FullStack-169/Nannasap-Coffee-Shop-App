
import type { Drink } from "../types/drink";

type DrinkCardProps = {
    drink: Drink;
};

function DrinkCard({ drink }: DrinkCardProps) {

    return (
        <article className="drink-card">

            <h3>{drink.name}</h3>

            <p>
                ประเภท: {drink.category}
            </p>

            <p>
                {drink.description}
            </p>

            <p className="price">
                ราคา {drink.price} บาท
            </p>

            <a href="#order">
                เลือกเครื่องดื่มนี้
            </a>

        </article>
    );
}

export default DrinkCard;
