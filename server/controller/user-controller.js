const User = require('../schema/user-schema.js');

const getUser = async (req, res) =>{
    try{
        const users = await User.find({});
        res.status(200).json(users);
    }catch(error){
        console.log("Error While Fetching Data", error);
    }
}

module.exports = getUser;