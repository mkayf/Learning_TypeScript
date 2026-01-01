"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greet() {
    return 'Hello, I am app.ts';
}
console.log(greet());
// Type annotation and inference
let orders = ['12', '43', '54', '75'];
let currentOrder;
for (let order of orders) {
    if (order === '54') {
        currentOrder = order;
        break;
    }
}
console.log(currentOrder);
//# sourceMappingURL=app.js.map