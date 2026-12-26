/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let myMap=new Map(), res=[];
    for(let i=0;i<bulbs.length;i++)
        myMap.set(bulbs[i], (myMap.get(bulbs[i])||0)^1);
    for(let [key, value] of myMap)
        if(value===1) res.push(key);
    return res.sort((a,b)=>a-b);
};