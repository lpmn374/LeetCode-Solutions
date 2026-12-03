/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let myMap=new Map();
    for(let [u,v] of edges){
        myMap.set(u, (myMap.get(u) || 0) +1);
        myMap.set(v, (myMap.get(v) || 0) +1);
    }
    for(let [key, values] of myMap)
        if(values===edges.length) return key;
    return -1;
};