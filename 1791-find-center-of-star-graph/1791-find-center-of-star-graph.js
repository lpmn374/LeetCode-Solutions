/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let myMap=new Map();
    for(let [u,v] of edges){
        if(!myMap.has(u)) myMap.set(u,[]);
        if(!myMap.has(v)) myMap.set(v,[]);
        myMap.get(u).push(v);
        myMap.get(v).push(u);
    }
    for(let [key, values] of myMap)
        if(values.length===edges.length) return key;
    return -1;
};