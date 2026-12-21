/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function(s) {
    let a=["a","e","i","o","u"]
    let b=s.split("")
    const filtered=b.filter((item)=>(
        a.includes(item.toLowerCase())
    ))
    const reverse=b.map((item)=>(
            a.includes(item.toLowerCase())
            ?filtered.pop()
            :item
    ))
    return reverse.join("")
};