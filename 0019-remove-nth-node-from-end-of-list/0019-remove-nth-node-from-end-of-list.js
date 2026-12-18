/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function(head, n) {
    let current=head, length=0, count=0;
    while(current!==null){
        length++;
        current=current.next;
    }
    let index=length-n-1;
    if(index<0) return head.next;
    current=head;
    while(count<=index && current!==null){
        if(count===index){
            current.next=current.next.next??null;
            break;
        }
        current=current.next;
        count++;
    }
    return head;
};
