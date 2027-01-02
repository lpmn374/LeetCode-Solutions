/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let n=s.length, mySet=new Set(), count=0;
    for(let i=0;i<n;i++)
        if(s[i]>='0' && s[i]<='9') mySet.add(Number(s[i]));
    for(let i=9;i>=0;i--){
        if(mySet.has(i)) count++;
        if(count===2) return i;
    }
    return -1;
};