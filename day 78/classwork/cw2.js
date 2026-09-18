//გაქვთ მასივი: const users = ['vip', 'regular', 'regular', 'vip', 'vip']. filter-ის გამოყენებით, თუ მომხმარებელი vip არის ჩაამატეთ მასივში


const users = ['vip', 'regular', 'regular', 'vip', 'vip'];

const vipUsers = users.filter(user => user === 'vip');

console.log(vipUsers);