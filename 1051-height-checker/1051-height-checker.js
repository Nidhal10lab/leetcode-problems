/**
 * @param {number[]} heights
 * @return {number}
 */
var heightChecker = function(heights) {
    let a=[...heights].sort((a,b)=>a-b)
    let b=heights
    let total=0
    for(let i=0;i<b.length;i++){
        if(a[i]!==b[i]){
            total++
        }
    }
    return total
};