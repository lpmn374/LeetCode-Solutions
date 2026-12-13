/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let res="", a='a'.charCodeAt(0), arr=new Array(26);
    for(let i=0;i<26;i++)
        arr[i]=String.fromCharCode(a+i);
    for(let i=0;i<s.length;i++)
        if(s[i]>='a'&&s[i]<='z') res+=s[i];
        else res+=arr[s[i-1].charCodeAt(0)-a+Number(s[i])];
    return res;
};