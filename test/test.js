let assert = require('assert')

let jsonapi = require('../index.js')
let resp = {}

beforeEach(() => {
  // Should implement as a factory, but this is fine for now.
  resp = {
    "data": {
      "data": {
        "id": "5",
        "type": "post",
        "attributes": {
          "created_at": "2019-04-14T04:18:54Z",
          "updated_at": "2019-04-14T04:18:54Z",
          "slug": "test-1a04b38f8141",
          "visible": true,
          "inactive": true,
          "title": "Test",
          "content": "test",
          "tags": null,
          "author": {
            "data": {
              "id": "3",
              "type": "user_synopsis",
              "attributes": {
                "created_at": "2019-04-10T16:42:40Z",
                "updated_at": "2019-04-10T16:42:40Z",
                "display_name": "Faux Admin",
                "first_name": "Faux",
                "last_name": "Admin",
                "profile_image": null
              }
            }
          },
          "post_at": "2019-04-14T04:18:54Z",
          "assets": {
            "data": [
              {
                "attributes": {
                  "asset_data": {
                    "data": {
                      "attributes": {
                        "byte_size": 12345,
                        "checksum": "TdiB0pwp+Q/e46uv184PYg==",
                        "content_type": "application/x-ipynb+json",
                        "filename": "003_expresion_circense.pzl",
                        "key": "f4rkk7gnphovry9lz4ryjnihwg4a",
                        "path": "/rails/active_storage/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBEUT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--09cd6420305df0762620133547dc0037a7fccdf8/003_expresion_circense.pzl"
                      }
                    }
                  }
                },
                "id": "3",
                "type": "blob"
              }
            ]
          },
          "puzzle_date": null,
          "pzl": null,
          "publisher": {
            "data": {
              "id": "34",
              "type": "publisher_summary",
              "attributes": {
                "created_at": "2019-04-10T23:29:42Z",
                "updated_at": "2019-04-10T23:29:42Z",
                "slug": "test-pubvlisher",
                "visible": true,
                "inactive": true,
                "age_rating": 4,
                "difficulty": "Variable",
                "display_name": "Test Pubvlisher?",
                "language": "en",
                "numeric_difficulty": 0,
                "profile_image": null,
                "editor": {
                  "data": {
                    "id": "3",
                    "type": "user_synopsis",
                    "attributes": {
                      "created_at": "2019-04-10T16:42:40Z",
                      "updated_at": "2019-04-10T16:42:40Z",
                      "display_name": "Faux Admin",
                      "first_name": "Faux",
                      "last_name": "Admin",
                      "profile_image": null
                    }
                  }
                },
                "publisher_puzzle_types": {
                  "data": [
                    {
                      "id": "34",
                      "type": "publisher_puzzle_type",
                      "attributes": {
                        "created_at": "2019-04-10T23:29:42Z",
                        "updated_at": "2019-04-10T23:29:42Z",
                        "difficulty": null,
                        "supported_styles": null,
                        "puzzle_type": {
                          "data": {
                            "id": "1",
                            "type": "puzzle_type",
                            "attributes": {
                              "created_at": "2019-04-10T16:42:40Z",
                              "updated_at": "2019-04-10T16:42:40Z",
                              "slug": "crossword",
                              "visible": true,
                              "inactive": false,
                              "display_name": "Crossword"
                            }
                          }
                        }
                      },
                      "relationships": {
                        "puzzle_type": {
                          "data": {
                            "id": "1",
                            "type": "puzzle_type"
                          }
                        }
                      }
                    }
                  ]
                }
              }
            }
          },
          "is_puzzle_post": null,
          "relationships": {
            "author": {
              "relationships": {},
              "id": "3",
              "type": "author"
            },
            "publisher": {
              "relationships": {},
              "id": "34",
              "type": "publisher"
            },
            "assets": []
          },
          "id": "5",
          "type": "post",
          "included": []
        },
        "relationships": {
          "author": {
            "data": {
              "id": "3",
              "type": "author"
            }
          },
          "publisher": {
            "data": {
              "id": "34",
              "type": "publisher"
            }
          },
          "post_conversation": {
            "data": null
          },
          "assets": {
            "data": []
          }
        }
      }
    },
    "status": 200,
    "statusText": "OK",
    "headers": {
      "cache-control": "max-age=0, private, must-revalidate",
      "content-type": "application/json; charset=utf-8",
      "etag": "W/\"76b44bd09b1ad5210b0063a41947c74f\"",
      "x-auth-token": "SzYafiv64UTc2HuiaHWNfQiT",
      "x-request-end-ts": "",
      "x-request-id": "c4951672-e4b3-4302-b131-6c67569a3277",
      "x-request-start-ts": "",
      "x-requested-at": "2020-06-27T21:23:55-05:00"
    },
    "config": {
      "url": "/posts/5",
      "method": "get",
      "headers": {
        "Accept": "application/json",
        "X-Auth-Token": "SzYafiv64UTc2HuiaHWNfQiT"
      },
      "baseURL": "https://avxw-dev-api.ngrok.io/",
      "transformRequest": [
        null
      ],
      "transformResponse": [
        null
      ],
      "timeout": 0,
      "xsrfCookieName": "XSRF-TOKEN",
      "xsrfHeaderName": "X-XSRF-TOKEN",
      "maxContentLength": -1
    },
    "request": {}
  }
})

describe('Public', function () {
  describe('#processSuccess', function () {
    it('should merge data and attributes', function () {
      const expectedDisplayName = resp.data.data.attributes.author.data.attributes.display_name

      let processed = jsonapi.processSuccess(resp)
      assert.equal(processed.id, resp.data.data.id)
      assert.equal(processed.created_at, resp.data.data.attributes.created_at)
      assert.equal(processed.created_at, resp.data.data.attributes.created_at)
      assert.equal(processed.author.data.attributes.display_name, expectedDisplayName)
    })

    describe('included relationships', function () {
      const userWithProjects = (attributes) => ({
        data: {
          data: {
            id: '1',
            type: 'users',
            attributes,
            relationships: { projects: { data: [{ id: '2', type: 'projects' }] } }
          },
          included: [{ id: '2', type: 'projects', attributes: { name: 'included' } }]
        }
      })

      it('keeps an embedded collection when attr_includes is enabled', function () {
        const projects = [{ name: 'embedded', details: { active: true } }]
        const processed = jsonapi.processSuccess(userWithProjects({ projects }), { attr_includes: true })

        assert.strictEqual(processed.projects, projects)
      })

      it('preserves an explicitly null attribute', function () {
        const processed = jsonapi.processSuccess(userWithProjects({ projects: null }), { attr_includes: true })

        assert.strictEqual(processed.projects, null)
      })

      it('still moves includes to a missing attribute', function () {
        const processed = jsonapi.processSuccess(userWithProjects({}), { attr_includes: true })

        assert.equal(processed.projects[0].name, 'included')
      })

      it('still populates the relationship separately by default', function () {
        const processed = jsonapi.processSuccess(userWithProjects({ projects: [] }))

        assert.deepStrictEqual(processed.projects, [])
        assert.equal(processed.relationships.projects.data[0].attributes.name, 'included')
      })
    })

    it('should recursively merge data and attributes', function () {
      const expectedDisplayName = resp.data.data.attributes.author.data.attributes.display_name
      const expectedAssetDataChk = resp.data.data.attributes.assets.data[0].attributes.asset_data.data.attributes.checksum
      let processed = jsonapi.processSuccess(resp, { recursive: true })

      assert.equal(
        processed.author.display_name,
        expectedDisplayName
      )
      assert.equal(
        processed.assets[0].asset_data.checksum,
        expectedAssetDataChk
      )
    })
  })
})
