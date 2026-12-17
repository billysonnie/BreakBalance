const {test}=require('node:test');
const assert=require('node:assert/strict');
const {evaluate,optimize}=require('./solver.js');
test('shortfall counts deficits only, and does not mutate staffing',()=>{
  const staffed=[4,4,4];
  assert.deepEqual(evaluate(staffed,[4,2,5],[0,0,1]),{available:[2,3,4],gaps:[2,0,1],total:3,peak:2});
  assert.deepEqual(staffed,[4,4,4]);
});
test('avoids a peak without dropping or moving a break outside its window',()=>{
  const breaks=[{original:0,allowed:[0,1]},{original:0,allowed:[0,2]}];
  assert.deepEqual(optimize([3,3,3],[3,2,2],breaks).slots,[1,2]);
});
test('equal shortfall favors smaller peak before movement',()=>{
  const breaks=[{original:0,allowed:[0,1]},{original:0,allowed:[0,1]}];
  const plan=optimize([3,3],[3,3],breaks);
  assert.deepEqual(plan.score,[2,1,1]);
  assert.deepEqual(plan.slots,[0,1]);
});
test('equal coverage and peak favor keeping the original break',()=>{
  assert.deepEqual(optimize([3,3],[1,1],[{original:1,allowed:[0,1]}]).slots,[1]);
});
test('infeasible staffing returns no plan',()=>{
  assert.equal(optimize([0],[0],[{original:0,allowed:[0]}]),null);
});
