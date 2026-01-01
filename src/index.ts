const arr: string[] = ['Kaif', 'Hasnat', 'Samad', 'Atiq', 'Hamza'];

function nameList(arr: string[]): string{
    let data: string = "";
    arr.forEach((item: string, i: number) => data += `${item}, number: ${i + 1}\n`);
    return data;
}

console.log(nameList(arr));