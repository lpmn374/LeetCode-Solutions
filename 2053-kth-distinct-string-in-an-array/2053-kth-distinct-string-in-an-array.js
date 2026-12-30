/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    let myMap=new Map(), n=arr.length;
    for(let i=0;i<n;i++)
        myMap.set(arr[i], (myMap.get(arr[i])||0) +1)
    for(let i=0;i<n;i++){
        if(myMap.get(arr[i])===1) k--;
        if (k===0) return arr[i];
    }
    return "";
};