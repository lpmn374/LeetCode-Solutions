/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let n=s.length, largest=-Infinity, snd=-Infinity;
    for(let i=0;i<n;i++)
        if(s[i]>='0' && s[i]<='9'){
            num=Number(s[i]);
            if(num>largest){
                snd=largest;
                largest=num;
            } 
            else if(num!==largest && num>snd) snd=num;
        }
    return snd>=0?snd:-1;
};