import type { Drink } from "../types/drink";

type DrinkCardProps = {
    drink: Drink;
};

function DrinkCard({ drink }: DrinkCardProps) {

    return (
        <article className="drink-card">

            <img
                className="drink-image"
                src={drink.image}
                alt={drink.name}
            />

            <div className="drink-card-content">

                <h3>{drink.name}</h3>

                <p className="price">
                    {drink.price} บาท
                </p>

                <p>
                    {drink.description}
                </p>

                <a href="#order">
                    + เลือกเครื่องดื่มนี้
                </a>

            </div>

        </article>
    );
}

export default DrinkCard;