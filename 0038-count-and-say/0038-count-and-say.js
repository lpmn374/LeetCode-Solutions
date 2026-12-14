/**
 * @param {number} n
 * @return {string}
 */
var countAndSay = function(n) {
    let res="";
    while(n>0){
        res=encode(res);
        n--;
    }
    return res;
};
function encode(str){
    let n=str.length;
    if(n===0) return "1";
    if(n===1) return "1"+str[0];
    let res="", count=1;
    for(let i=1;i<=n;i++){
        if(i<n && str[i]===str[i-1]) count++;
        else{
            res+=count.toString()+str[i-1];
            count=1;
        }
    }
    return res;
}