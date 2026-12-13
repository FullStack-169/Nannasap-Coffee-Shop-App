
function OrderForm() {

    return (
        <section id="order">

            <h2>สั่งเครื่องดื่ม</h2>

            <form className="order-form">

                <div className="field">

                    <label htmlFor="customerName">
                        ชื่อผู้สั่ง
                    </label>

                    <input
                        id="customerName"
                        name="customerName"
                        type="text"
                        placeholder="กรอกชื่อของคุณ"
                    />

                </div>

                <div className="field">

                    <label htmlFor="menuItem">
                        เลือกเครื่องดื่ม
                    </label>

                    <select
                        id="menuItem"
                        name="menuItem"
                    >
                        <option value="">
                            เลือกเครื่องดื่ม
                        </option>

                        <option value="americano">
                            Americano
                        </option>

                        <option value="latte">
                            Latte
                        </option>

                        <option value="matcha-latte">
                            Matcha Latte
                        </option>

                    </select>

                </div>

                <div className="field">

                    <label htmlFor="quantity">
                        จำนวนแก้ว
                    </label>

                    <input
                        id="quantity"
                        name="quantity"
                        type="number"
                        min="1"
                        defaultValue="1"
                    />

                </div>

                <button type="button">
                    สั่งเครื่องดื่ม
                </button>

            </form>

        </section>
    );
}

export default OrderForm;
