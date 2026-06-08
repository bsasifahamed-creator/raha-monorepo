"use client"
import React from "react"
import { withAsyncPaginate } from "react-select-async-paginate"
// import { makeProfileGETCall, makeProfilePOSTCall } from "@/helpers/api-call-handlers"
// import BaseSelectField from "../base/BaseSelectField"
import { makeProfileGETCall, makeProfilePOSTCall } from "@/methods/APICallHandlers"
import BasicSelectInput from "../base/BasicSelectInput"

const PlaceSelector = ({
  urlPath,
  additionalParams = {},
  method = "POST",
  formatResponse = (res) => ({
    options: [],
    totalCount: 0
  }),
  limit = 10,
  limitKey = "limit",
  addOnOptions = [],
  skipKey = "skip",
  paginateKey,
  skipFlag = false,
  abortSameRequestFound = true,
  searchKey = "searchText",
  debounceTimeout = 600,
  setValue = () => {},
  selectDefaultOption = false,
  value,
  defaultOptions = [],
  onChange,
  apiHandlerParams ={},
  ...props
}) => {
  const apiHandler =
    method === "POST" ? makeProfilePOSTCall : makeProfileGETCall

  const loadOptions = async (search, loadedOptions, { page }) => {
    if (skipFlag || search?.length === 0) {
      return {
        options: defaultOptions,
        hasMore: false
      }
    }

    try {
      const { responseData, error } = await apiHandler({
        urlPath,
        abortSameRequestFound,
        reqBody: {
          [searchKey]: search || "",
          ...additionalParams
        },
        ...apiHandlerParams
      })

      if (error) {
        console.error("Error loading options:", error)
        return {
          options: defaultOptions,
          hasMore: false
        }
      }

      const { options = [], totalCount = 0 } = formatResponse(responseData || {})

      // Set first option as default if needed
      if (page === 0 && selectDefaultOption && !value && options.length > 0) {
        setValue(options[0])
      }

      return {
        options: page === 0 ? [...addOnOptions, ...options] : options,
        hasMore: totalCount > limit * (page + 1),
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      console.error("Error in loadOptions:", error)
      return {
        options: defaultOptions,
        hasMore: false
      }
    }
  }

  const AsyncSelect = withAsyncPaginate(BasicSelectInput)
  
  return (
    <AsyncSelect
      key={paginateKey}
      debounceTimeout={debounceTimeout}
      loadOptions={loadOptions}
      value={value}
      onChange={onChange}
      hideDropdownIndicator={true}
      additional={{
        page: 0
      }}
      defaultOptions={defaultOptions}
      {...props}
    />
  )
}

export default PlaceSelector



// "use client"
// import React from "react"
// import { withAsyncPaginate } from "react-select-async-paginate"
// import { makeProfileGETCall, makeProfilePOSTCall } from "@/helpers/api-call-handlers"
// import BaseSelectField from "../base/BaseSelectField"

// const AsyncPaginateSelect = ({
//   urlPath,
//   additionalParams = {},
//   method = "POST",
//   formatResponse = () => {}, // returns { options, totalCount}
//   limit = 10,
//   limitKey = "limit",
//   addOnOptions = [],
//   skipKey = "skip",
//   paginateKey,
//   skipFlag = false,
//   abortSameRequestFound = true,
//   searchKey = "searchText",
//   debounceTimeout = 600,
//   setValue = () => {},
//   selectDefaultOption = false,
//   value,
//   defaultOptions = [],
//   ...props
// }) => {
//   const apiHandler =
//     method === "POST" ? makeProfilePOSTCall : makeProfileGETCall

//   const loadOptions = async (search, loadedOptions, { page, hasMore }) => {
//     if (!skipFlag) {
//       const { responseData } = await apiHandler({
//         urlPath,
//         abortSameRequestFound: abortSameRequestFound,
//         reqBody: {
//           [searchKey]: search!==""?search:undefined,
//           [limitKey]: limit,
//           [skipKey]: page * limit,
//           ...additionalParams
//         }
//       })
//       const { options, totalCount } = formatResponse(responseData)

//       if (page === 0 && selectDefaultOption && !value) {
//         setValue(() => options?.[0])
//       }

//       return {
//         options: page === 0 ? [...addOnOptions, ...options] : options || [],
//         hasMore: totalCount > limit * (page + 1),
//         additional: {
//           page: page + 1
//         }
//       }
//     }
//   }

//   const AsyncSelect = withAsyncPaginate(BaseSelectField)
//   return (
//     <AsyncSelect
//       key={paginateKey}
//       debounceTimeout={debounceTimeout}
//       loadOptions={loadOptions}
//       value={value}
//       additional={{
//         page: 0
//       }}
//       defaultOptions={defaultOptions}
//       {...props}
//     />
//   )
// }

// export default AsyncPaginateSelect
