/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number}
 */
var minPatches = function(nums, n) {
    let miss=1, count=0, i=0, m=nums.length;
    while(miss<=n){
        if(i<m && nums[i]<=miss){
            miss+=nums[i];
            i++;
        }
        else{
            miss*=2;
            count++;
        }
    }
    return count;
};

