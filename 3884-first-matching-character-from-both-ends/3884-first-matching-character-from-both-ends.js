/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    let n=s.length, i=0;
    while(i<=n-i-1){
        if(s[i]===s[n-i-1]) return i;
        i++;
    }
    return -1;
};