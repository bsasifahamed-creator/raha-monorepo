const makeFormData = (data = {}, preserveEmptyString = false) => {
  const formData = new FormData();

  for (const each in data) {
    if (data[each] !== null && data[each] !== undefined) {
      if (Array.isArray(data[each])) {
        for (let i = 0; i < data[each].length; i++) {
          if (!!data[each][i]) {
            formData.append(`${each}`, data[each][i]);
          }
        }
      } else {
        if (
          data[each] ||
          data[each] === 0 ||
          (preserveEmptyString && data[each] === "")
        ) {
          formData.append(each, data[each]);
        }
      }
    }
  }

  for (var pair of formData.entries()) {
    // console.log(pair[0] + ", " + pair[1]);
  }
  return formData;
};
export default makeFormData