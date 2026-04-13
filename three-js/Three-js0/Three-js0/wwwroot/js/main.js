alert("Hello World!!!")

import { Point } from './Point.js';

let x = 3
let y = 5
console.log(x + y)

console.log(typeof "строка")     // "string"
console.log(typeof 42)           // "number"
console.log(typeof true)         // "boolean"
console.log(typeof undefined)    // "undefined"
console.log(typeof null)         // "object"
console.log(typeof Symbol())     // "symbol"
console.log(typeof 10n)          // "bigint"


let user = {
    name: "John",
    surname: "Doe",
    age: 25
};

console.log(user.name + " " + user.surname)


class Rectangle {
    constructor(left, top, width, height) {
        this.left = left;
        this.top = top;
        this.width = width;
        this.height = height;
    }

    get area() {
        return this.width * this.height;
    }

    move(dx, dy) {
        this.left += dx;
        this.top += dy;
    }


    overlap(rect) {
        const l1 = new Point(this.left, this.top)
        const r1 = new Point(this.left + this.width, this.top - this.height)

        const l2 = new Point(rect.left, rect.top)
        const r2 = new Point(rect.left + rect.width, rect.top - rect.height)

        // один из прямоугольников справа от другого
        if (l1.x >= r2.x || l2.x >= r1.x) { return false; }

        // один из прямоугольников ниже другого
        if (l1.y <= r2.y || l2.y <= r1.y) { return false; }

        return true;
    }
}

const rect1 = new Rectangle(10, 10, 100, 50)
const rect2 = new Rectangle(50, 20, 200, 80)

console.log(rect1.area)
console.log(rect2.area)

console.log(rect1.overlap(rect2))
rect1.move(10, 90)
console.log(rect1.overlap(rect2))






class game {
    constructor(name) {
        this.days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        this.name = name;
        this.mouse = { x: 0, y: 0 };

        document.addEventListener('mousemove', this.mouseMove.bind(this));
    }

    mouseMove(evt) {
        console.log(this.name);
        this.x = evt.clientX;
        this.y = evt.clientY;
    }

    showDays() {
        const self = this;
        this.days.forEach(function (day) {
            console.log(`global name = '${name}' game name = '${self.name}'  day = '${day}'`);
        });
    }
}


const myGame = new game('Scope example');
myGame.showDays();
