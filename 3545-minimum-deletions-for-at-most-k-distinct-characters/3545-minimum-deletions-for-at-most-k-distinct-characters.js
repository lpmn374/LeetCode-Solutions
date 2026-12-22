/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    let char=new Array(26).fill(0), a='a'.charCodeAt(0), distinct=0, res=0;
    for(let i=0;i<s.length;i++){
        tmp=s[i].charCodeAt(0);
        if(char[tmp-a]===0) distinct++;
        char[tmp-a]++;
    }
    let exist=new Array(distinct), index=0;
    for(let i=0;i<26;i++)
        if(char[i]>0) exist[index++]=char[i];
    exist.sort((a,b)=>a-b);
    index=0;
    while(distinct>k){
        res+=exist[index++];
        distinct--;
    }
    return res;
};