/**
 * Checks if a given file name corresponds to an image file based on its extension.
 *
 * @param {string} fileName - The file name or path to check.
 * @returns {boolean} - Returns `true` if the file is an image, otherwise `false`.
 */
export function isImageFile(fileName) {

    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
    const extension = fileName?.split('.').pop().toLowerCase();
    return imageExtensions?.includes(extension);
  }