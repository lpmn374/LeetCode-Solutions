/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    let sum=0, n=nums.length;
    for(let i=0;i<n;i++){
        let min=nums[i], max=nums[i];
        for(let j=i+1;j<n;j++){
            min=Math.min(min,nums[j]);
            max=Math.max(max, nums[j]);
            sum+=max-min;
        }
    }
    return sum;
};
