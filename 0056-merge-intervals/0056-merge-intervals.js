/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {
    intervals.sort((a,b)=>a[0]-b[0]);
    let res=[], head=intervals[0][0], tail=intervals[0][1];
    for(let i=1;i<intervals.length;i++){
        if(tail>=intervals[i][0]) tail=Math.max(tail, intervals[i][1]);
        else{
            res.push([head,tail]);
            head=intervals[i][0];
            tail=intervals[i][1];
        }
    }
    res.push([head,tail]);
    return res;
};