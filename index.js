/*
  Processes passed data based on JSON-API defaults into more manageable data.

  This should probably be refactored as a class.
*/
export const processData = (data) => {
  let processed
  // We expect either an object or array to be returned.
  const isArray = Array.isArray(data)

  if (isArray) {
    processed = processReturnedArray(data)
  } else {
    processed = processReturnedObject(data)
  }

  return processed
}

export const processIncludes = (processed, opts = {}) => {
  if (!processed.included) {
    return processed
  }

  if (Array.isArray(processed)) {
    processed = processed.map((item) => {
      item.included = processed.included
      return includesToRelationships(item, opts)
    })
  } else {
    processed = includesToRelationships(processed, opts)
  }


  return processed
}

// Processes passed data.
export const processSuccess = (resp, opts = {}) => {
  resp = resp || {}
  const body = resp.data || {}
  const data = body.data || {}
  const included = body.included || []

  let processed = processData(data)
  processed.included = included
  processed = processIncludes(processed, opts)

  return processed
}

// JSON-API array processing.
export const processReturnedArray = (arr) => {
  let items = []

  for (let item of arr) {
    items.push(
      processReturnedObject(item)
    )
  }

  return items
}

// JSON-API object processing.
export const processReturnedObject = (obj) => {
  let attrs = obj.attributes || {}
  attrs.relationships = attrs.relationships || {}
  attrs.id = obj.id
  attrs.type = obj.type

  if (obj.relationships) {
    for (let k in obj.relationships) {
      if (obj.relationships[k].data) {
        attrs.relationships[k] = processData(obj.relationships[k].data)
      }
    }
  }

  return attrs
}

// Emits to parent for generic error handling.
// Otherwise, simply override this method
export const processErrors = (resp) => {
  console.log('ERROR')
  console.error(resp)

  let err = resp.response.data.error
  const errs = resp.response.data.errors
  if (errs && errs.length) {
    err = resp.response.data.errors[0]
  } else if (errs && !errs.length) {
    err = ''
    Object.keys(errs).forEach((item) => {
      err += [item, errs[item]].join(' ')
    })
  }

  return err
}

/* Private methods */

const hasOne = (rel) => {
  return !Array.isArray(rel)
}

const includesToRelationships = (processed, opts = {}) => {
  for (let rel in processed.relationships) {
    // skip if there are already relationship attributes.
    if (processed.relationships[rel].attributes) { continue }

    let relObjs = processed.relationships[rel]
    const relHasOne = hasOne(relObjs)
    const relArr = relHasOne ? [ relObjs ] : relObjs

    let included = processed.included.filter(item => {
      return relArr.filter(obj => {
        return item.type === obj.type && item.id === obj.id
      }).length > 0
    })

    if (included.length) {
      let item = (relHasOne ? included[0] : included)

      if (opts.attr_includes) {
        processed[rel] = relHasOne ? processReturnedObject(item) : processReturnedArray(item)
      } else {
        processed.relationships[rel] = {
          data: item
        }
      }
    }
  }

  return processed
}
