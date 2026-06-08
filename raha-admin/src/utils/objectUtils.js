import DraggableSerialNumber from "@/components/table/sortable/DraggableSerialNumber";

/**
 * Retrieves a value from an object using a key string. The key can represent a nested property
 * by using dot notation (e.g., "address.location.name"). If the key is not found or the path
 * is invalid, the function returns `undefined`.
 *
 * @param {Object} obj - The object from which to retrieve the value. Can be a nested object.
 * @param {string} key - The key string used to access the value. Use dot notation for nested keys.
 * @returns {*} - The value corresponding to the key, or `undefined` if the key is not found or the path is invalid.
 *
 */
export function getValueFromObject(obj, key) {
  // Split the key by '.' to handle nested keys
  const keys = key?.split(".");

  // Use reduce to traverse the object
  return keys?.reduce((acc, currentKey) => {
    // If the accumulator is not an object or the key doesn't exist, return undefined
    if (acc && typeof acc === "object" && currentKey in acc) {
      return acc[currentKey];
    } else {
      return undefined;
    }
  }, obj); // Start with the root object
}

/** * Generates a column configuration for a table that displays serial numbers.
 * The serial number starts from the given `skip` value and increments by 1 for each row.
 * * @param {number} skip - The number to skip before starting the serial numbers.
 * @returns {Object} - A column configuration object with a title and a custom component to render the serial number.
 */
export const getTableSerialNumberColumn = (skip, isDraggable = false) => ({
  title: "#",
  customComponent: isDraggable
    ? (row, index) => (
        <DraggableSerialNumber skip={skip} row={row} index={index} />
      )
    : (row, index) => index + skip + 1,
  headerClassName: "w-[50px]",
  dataClassName: "font-normal",
});

/**
 *
 * Updates the state object by updating only the changed values
 *
 * @param {Function} setFunction - React state set function
 * @param {Object} updateValues - values to update
 * @returns
 */
export const updateStateObject = (
  setFunction = () => {},
  updateValues = {}
) => {
  setFunction((prev) => ({ ...prev, ...updateValues }))
}
