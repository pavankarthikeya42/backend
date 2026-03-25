const mangoose =  require('mongoose');
const url ='mongodb+srv://pavankarthikeya42_db_user:4nmceWHxeH1eLyYU@cluster0.f0eb0dn.mongodb.net/?appName=Cluster0';

const connection = mangoose.connect(url)
    .then(()=>{
        console.log('connnected to daatbase');
    })
    .catch((err)=>{
        console.log('error connecting to database',err);
    });

module.exports = connection;