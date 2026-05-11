))
.catch(err => console.log(err));

const cropSchema = new mongoose.Schema({
    farmer: String,
    land: String,
    area: String,