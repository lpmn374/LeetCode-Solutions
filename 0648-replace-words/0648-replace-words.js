/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
var replaceWords = function(dictionary, sentence) {
    let n=dictionary.length, m=sentence.length, word="", res="", mySet=new Set(), move=false;
    for(let i=0;i<n;i++)
        mySet.add(dictionary[i]);
    for(let i=0;i<m;i++){
        if(move && sentence[i]!==" ") continue;
        if(sentence[i]===" "){
            res+=word+" ";
            word="";
            move=false;
            continue;
        }
        word+=sentence[i];
        if(mySet.has(word)){
            res+=word;
            word="";
            move=true;
        }
    }
    return word!==""?res+=word:res;
};