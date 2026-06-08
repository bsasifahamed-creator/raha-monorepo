const XLSX = require("xlsx");

module.exports = async (file = {}) => {
    var response = { success: false, message: "", data: {} }
    try {
        const workbook = XLSX.readFile(file.path);
        var sheet_name_list = workbook.SheetNames;
        let jsonData = XLSX.utils.sheet_to_json(
            workbook.Sheets[sheet_name_list[0]]
        );
        if (jsonData.length === 0) {
            response.message = "Xcel sheet has no data";
        } else {
            response.success = true
            response.data = jsonData;
        }
    }
    catch (e) {
        response.message = "Excel conversion failed"
    }
    return response
}