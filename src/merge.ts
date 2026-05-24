// merge 3 arrays เข้าด้วยกันแบบเรียงจากน้อยไปมาก
// collection_1 กับ collection_3 เรียงน้อยไปมากอยู่แล้ว
// แต่ collection_2 เรียงมากไปน้อย เลยต้องอ่านย้อนกลับ
export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {
    const result: number[] = [];

    let i = 0;
    let j = collection_2.length - 1; // เริ่มจากตัวท้ายสุดเพราะมันเรียงกลับด้าน
    let k = 0;

    // วนจนกว่าจะดึงค่าออกมาครบทุกตัว
    while (i < collection_1.length || j >= 0 || k < collection_3.length) {
        // ถ้า array ไหนหมดแล้วก็ให้เป็น Infinity ไปเลย จะได้ไม่ถูกเลือก
        const val1 = i < collection_1.length ? (collection_1[i] as number) : Infinity;
        const val2 = j >= 0 ? (collection_2[j] as number) : Infinity;
        const val3 = k < collection_3.length ? (collection_3[k] as number) : Infinity;

        const minVal = Math.min(val1, val2, val3);

        // ถ้าได้ Infinity แปลว่าหมดทุก array แล้ว ออก loop
        if (minVal === Infinity) {
            break;
        }

        // เช็คว่าค่าน้อยสุดมาจาก array ไหน แล้ว push เข้า result
        // ใช้ if แยกกันไม่ใช่ else if เผื่อมีค่าซ้ำกันหลาย array
        if (val1 === minVal) {
            result.push(val1);
            i++;
        }
        if (val2 === minVal) {
            result.push(val2);
            j--;
        }
        if (val3 === minVal) {
            result.push(val3);
            k++;
        }
    }

    return result;
}

// ลองรันดู
const result1 = merge([1, 5, 9], [8, 4, 2], [3, 6, 7]);
console.log("Test 1:", result1);

const result2 = merge([1, 3, 3, 5], [5, 4, 3, 2], [3, 4, 6]);
console.log("Test 2:", result2);

const result3 = merge([1, 10], [9, 8, 7, 6], [2, 3, 4, 5]);
console.log("Test 3:", result3);
