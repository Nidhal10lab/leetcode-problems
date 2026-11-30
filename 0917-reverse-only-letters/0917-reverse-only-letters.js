/**
 * @param {string} s
 * @return {string}
 */
var reverseOnlyLetters = function(s) {
    let a=s.split("")
    let letters=a.filter((char)=>/[a-zA-Z]/.test(char))
      letters.reverse();
    let index = 0;
    for(let i=0;i<a.length;i++){
        if(/[a-zA-Z]/.test(a[i])){
            a[i] = letters[index];
            index++;
        }
    }
    return a.join("")
};