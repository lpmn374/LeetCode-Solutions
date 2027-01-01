/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    /**
     * @param {integer} n Total versions
     * @return {integer} The first bad version
     */
    return function(n) {
        let first=1, last=n;
        if(isBadVersion(first)) return first;
        if(!isBadVersion(last-1)) return last;
        let updated=null; 
        while(first<last){
            let mid=first+Math.floor((last-first)/2);
            if(isBadVersion(mid)){
                last=mid;
                updated=1;
            } 
            else{
                first=mid+1;
                updated=-1;
            }
            if (updated===1 && !isBadVersion(last-1)) return last;
            if (updated===-1 && isBadVersion(first)) return first;
        }
        return first;
    };
};
