/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let myMap=new Map(), n=edges.length;
    for(let i=0;i<n;i++){
        let u=edges[i][0], v=edges[i][1];
        myMap.set(u, (myMap.get(u)||0)+1);
        myMap.set(v, (myMap.get(v)||0)+1);
    }
    for(let [key, value] of myMap)
        if(value===n) return key;
    return -1;
};