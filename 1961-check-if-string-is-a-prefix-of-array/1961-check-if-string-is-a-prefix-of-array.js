/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let n=s.length, m=0, k=0, l=words.length, lenWord=words[0].length;
    for(let i=0;i<n;i++){
        if(k>=lenWord){
            k=0;
            m++;
            if(m>=l) return false;
            lenWord=words[m].length;
        }
        if(s[i]!==words[m][k] || (i===n-1 && k!==lenWord-1)) return false;
        k++;
    }
    return true;
};