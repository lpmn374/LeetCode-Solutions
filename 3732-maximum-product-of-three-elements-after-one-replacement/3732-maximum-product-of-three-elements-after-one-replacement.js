/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let n=nums.length;
    for(let i=0;i<n;i++)
        if(nums[i]<0) nums[i]*=-1;
    nums.sort((a,b)=>a-b);
    return nums[n-1]*nums[n-2]*(10**5);
};