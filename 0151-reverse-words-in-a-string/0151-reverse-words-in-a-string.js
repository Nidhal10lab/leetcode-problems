/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function(s) {
    let a=s.trim().split(" ").filter((item)=>item!=="").reverse().join(" ")
    return a
};