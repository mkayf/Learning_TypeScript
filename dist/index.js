"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const arr = ['Kaif', 'Hasnat', 'Samad', 'Atiq', 'Hamza'];
function nameList(arr) {
    let data = "";
    arr.forEach((item, i) => data += `${item}, number: ${i + 1}\n`);
    return data;
}
console.log(nameList(arr));
//# sourceMappingURL=index.js.map