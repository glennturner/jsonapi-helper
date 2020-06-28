let assert = require('assert')

let resp = require('./factories/resp')

before(() => {
  console.log('Hooks level')
  console.log(resp)
})

describe('Array', function () {
  describe('#indexOf()', function () {
    it('should return -1 when the value is not present', function () {
      assert.equal([1, 2, 3].indexOf(4), -1)
    })
  })
})
