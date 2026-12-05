/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    let result=[];
    for(let i=0;i<s.length;i++){
        if(result.length>0){
            let distance=Math.abs(result[result.length-1].charCodeAt(0)-s[i].charCodeAt(0));
            if (distance===1 || distance===25){
                result.pop();
                continue;
            }
        }
        result.push(s[i]);
    }
    return result.join('');
};