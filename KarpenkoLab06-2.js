class PowerElement {
    getDayPower() {
        return 0;
    }

    getNightPower() {
        return 0;
    }
}

class PowerStation extends PowerElement {
    constructor(power) {
        super();
        this.power = power;
    }

    getDayPower() {
        return this.power;
    }

    getNightPower() {
        return this.power;
    }
}

class SolarPanel extends PowerElement {
    constructor(power) {
        super();
        this.power = power;
    }

    getDayPower() {
        return this.power;
    }

    getNightPower() {
        return 0;
    }
}

class House extends PowerElement {
    constructor(apartments) {
        super();
        this.apartments = apartments;
    }

    getDayPower() {
        return -(this.apartments * 4 / 1000);
    }

    getNightPower() {
        return -(this.apartments * 1 / 1000);
    }
}

class PowerLine {
    constructor(capacity, pricePerMW) {
        this.capacity = capacity;
        this.pricePerMW = pricePerMW;
    }

    calculate(balance) {

        let transfer = 0;

        if (balance < 0) {
            transfer = Math.min(Math.abs(balance), this.capacity);

            return {
                energy: transfer,
                cost: transfer * this.pricePerMW
            };
        }

        if (balance > 0) {
            transfer = Math.min(balance, this.capacity);

            return {
                energy: transfer,
                cost: -(transfer * this.pricePerMW)
            };
        }

        return {
            energy: 0,
            cost: 0
        };
    }
}

class PowerGrid {
    constructor() {
        this.elements = [];
        this.lines = [];
    }

    addElement(element) {
        this.elements.push(element);
    }

    addLine(line) {
        this.lines.push(line);
    }

    calculate(period) {

        let total = 0;

        for (let element of this.elements) {

            if (period === "day") {
                total += element.getDayPower();
            } else {
                total += element.getNightPower();
            }
        }

        return total;
    }

    process(period) {

        let balance = this.calculate(period);

        console.log(`\n=== ${period.toUpperCase()} ===`);
        console.log(`Баланс енергії: ${balance.toFixed(2)} МВт`);

        let totalMoney = 0;

        for (let line of this.lines) {

            let result = line.calculate(balance);

            if (balance < 0) {
                balance += result.energy;
            } else {
                balance -= result.energy;
            }

            totalMoney += result.cost;

            if (result.energy > 0) {

                if (result.cost > 0) {
                    console.log(
                        `Куплено ${result.energy.toFixed(2)} МВт за ${result.cost.toFixed(2)}`
                    );
                } else {
                    console.log(
                        `Продано ${result.energy.toFixed(2)} МВт. Прибуток ${Math.abs(result.cost).toFixed(2)}`
                    );
                }
            }
        }

        console.log(`Фінальний баланс: ${balance.toFixed(2)} МВт`);

        if (totalMoney > 0) {
            console.log(`Витрати: ${totalMoney.toFixed(2)}`);
        } else {
            console.log(`Прибуток: ${Math.abs(totalMoney).toFixed(2)}`);
        }
    }
}
const grid = new PowerGrid();

grid.addElement(new PowerStation(50));
grid.addElement(new PowerStation(30));

grid.addElement(new SolarPanel(3));
grid.addElement(new SolarPanel(5));

grid.addElement(new House(100));
grid.addElement(new House(250));

grid.addLine(new PowerLine(20, 100));
grid.addLine(new PowerLine(50, 120));

grid.process("day");
grid.process("night");