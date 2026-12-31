/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let n=edges.length, key, key1=edges[0][0], key2=edges[0][1];
    for(let i=1;i<n;i++){
        let u=edges[i][0], v=edges[i][1];
        if(u===key1 || v===key1) key=key1;
        else if(u===key2 || v===key2) key=key2;
        else return -1;
    }
    return key;
};