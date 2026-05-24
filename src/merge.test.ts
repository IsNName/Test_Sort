import { merge } from './merge';

describe('merge function', () => {

    // ลองรวม 3 arrays ปกติ
    it('should merge three sorted arrays correctly', () => {
        const result = merge([1, 5, 9], [8, 4, 2], [3, 6, 7]);
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    // ส่ง array ว่างๆ เข้าไปทั้ง 3 ตัว
    it('should return empty array when all inputs are empty', () => {
        const result = merge([], [], []);
        expect(result).toEqual([]);
    });

    // ส่ง array ว่างแค่บางตัว
    it('should handle some empty arrays', () => {
        const result = merge([1, 2, 3], [], [4, 5, 6]);
        expect(result).toEqual([1, 2, 3, 4, 5, 6]);
    });

    // มีเลขซ้ำกันข้าม array
    it('should handle duplicate values across arrays', () => {
        const result = merge([1, 3, 3, 5], [5, 4, 3, 2], [3, 4, 6]);
        expect(result).toEqual([1, 2, 3, 3, 3, 3, 4, 4, 5, 5, 6]);
    });

    // array ขนาดไม่เท่ากัน
    it('should handle arrays of different sizes', () => {
        const result = merge([1, 10], [9, 8, 7, 6], [2, 3, 4, 5]);
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

});
