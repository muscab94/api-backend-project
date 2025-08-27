const mongoose = require("mongoose")

const studentSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    ClassName: {
        type: String,

    },
    phone: {
        type: Number,
        required: true
    }

})

module.exports = mongoose.model("students", studentSchema)