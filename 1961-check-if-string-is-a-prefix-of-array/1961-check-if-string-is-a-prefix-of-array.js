/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let checkStr="", n=words.length, m=s.length;
    for(let i=0;i<n;i++){
        checkStr+=words[i];
        if(checkStr===s) return true;
        if(checkStr.length>m) return false;
    }
    return false;
};