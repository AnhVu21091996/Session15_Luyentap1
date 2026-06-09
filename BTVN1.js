let mang = [3, 6, 8, 12, 7, 200, 66, 15, 57, 21, 101];

let max = 0;
let chiso = 0;

for (let i in mang){
    if(max < mang[i]){
        max = mang[i];
        chiso = i;
    }
}

console.log('Phần tử lớn nhất là: ' + max);
console.log('Chỉ số là: ' + chiso);