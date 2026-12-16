/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function(nums, target) {
    const findBound=(isFirst)=>{
        let l=0, r=nums.length-1, idx=-1;
        while(l<=r){
            let m=l+Math.floor((r-l)/2);
            if(nums[m]===target){
                idx=m;
                if(isFirst) r=m-1; 
                else l=m+1;         
            } 
            else if(nums[m]<target) l=m+1;
            else r=m-1;
        }
        return idx;
    };
    let first = findBound(true);
    if (first===-1) return [-1, -1]; 
    return [first, findBound(false)];
};