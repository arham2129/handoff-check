const assert=require('node:assert/strict');
const {sample,analyze,valid}=require('./model.js');
const expected=["Draft","1 / 4 match","3 / 4 match","4 / 4 match"];
assert.ok(valid(sample));
assert.ok(!valid({}));
assert.ok(!valid(null));
const before=JSON.stringify(sample);
expected.forEach((metric,i)=>assert.equal(analyze(sample,i)[0],metric));
assert.equal(JSON.stringify(sample),before);
assert.equal(analyze({...sample,draft:sample.source},1)[0],'4 / 4 match');
assert.equal(analyze({...sample,source:{...sample.source,Reference:''}},3)[0],'3 / 4 match');
console.log('Tests passed');

