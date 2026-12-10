/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    let myMap=new Map();
    for(let i=operations.length-1;i>=0;i--)
        myMap.set(operations[i][0], myMap.get(operations[i][1])??operations[i][1]);
    for(let i=0;i<nums.length;i++)
        if(myMap.has(nums[i])) nums[i]=myMap.get(nums[i]);
    return nums;
};