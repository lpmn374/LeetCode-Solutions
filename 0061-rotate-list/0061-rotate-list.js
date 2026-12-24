/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var rotateRight = function(head, k) {
    if(!head || !head.next || k===0) return head;
    let tail=head, length=1;
    while(tail.next!==null){
        length++;
        tail=tail.next;
    }
    k%=length;
    if(k===0) return head;
    let current=head;
    for (let i=1;i<length-k;i++) current=current.next;
    let newHead=current.next;
    current.next=null;
    tail.next=head;
    return newHead;
};