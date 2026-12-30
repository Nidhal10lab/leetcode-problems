/**
 * @param {string} digits
 * @return {string[]}
 */
var letterCombinations = function(digits) {
    const phone = {
        2: ["a", "b", "c"],
        3: ["d", "e", "f"],
        4: ["g", "h", "i"],
        5: ["j", "k", "l"],
        6: ["m", "n", "o"],
        7: ["p", "q", "r", "s"],
        8: ["t", "u", "v"],
        9: ["w", "x", "y", "z"]
    };
    if (digits.length === 0) return [];
    let rec = digits.split("");
    let result = [""];
    for (let i = 0; i < rec.length; i++) {
        let letters = phone[rec[i]];
        let temp = [];
        for (let j = 0; j < result.length; j++) {
            for (let k = 0; k < letters.length; k++) {
                temp.push(result[j] + letters[k]);
            }
        }
        result = temp;
    }
    return result;
};