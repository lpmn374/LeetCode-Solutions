/**
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
var minBitFlips = function(start, goal) {
    return compareNums(convertNum(start), convertNum(goal))
};
function convertNum(num){
    let res="";
    while(num>0){
        res+=(num%2).toString();
        num=Math.floor(num/2);
    }
    return res;
};
function compareNums(num1, num2){
    let len=Math.min(num1.length, num2.length), count=0, n=0;
    while(n<num1.length || n<num2.length){
        if(n<len){
            if(num1[n]!==num2[n]) count++;
        }
        else if(n<num1.length){
            if(num1[n]==="1") count++;
        }
        else{
            if(num2[n]==="1") count++;
        }
        n++;
    }
    return count;
}