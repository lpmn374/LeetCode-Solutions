/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let arr=new Array(10).fill(0), n=s.length, count=0;
    for(let i=0;i<n;i++)
        if(s[i]>='0' && s[i]<='9') arr[Number(s[i])]++;
    for(let i=9;i>=0;i--){
        if(arr[i]>0) count++;
        if(count===2) return i;
    }
    return -1;
};