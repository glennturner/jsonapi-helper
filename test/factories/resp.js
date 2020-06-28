module.exports = {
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
        "data": []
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
}
