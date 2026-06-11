import dhoniImage from "../assets/ms-dhoni-csk.jpg"
import viratImage from "../assets/virat-kohli-rcb.jpg"
import rohitImage from "../assets/rohit-sharma-mi.jpg"
import sachinImage from "../assets/sachin-tendulkar-mi.jpg"
import yuvrajImage from "../assets/yuvraj-singh-kxip.jpg"
import gayleImage from "../assets/chris-gayle-rcb.jpg"
import watsonImage from "../assets/shane-watson-csk-shot.jpg"

const rainaImage = "https://api-timescontent.timesofindia.com/api/v1/image-path/share/jpg/435353"
const abImage = "https://api-timescontent.timesofindia.com/api/v1/image-path/share/jpg/435968"
const gambhirImage = "https://api-timescontent.timesofindia.com/api/v1/image-path/share/jpg/367490"
const gangulyImage = "https://api-timescontent.timesofindia.com/api/v1/image-path/share/jpg/79189"
const irfanImage = "https://api-timescontent.timesofindia.com/api/v1/image-path/share/jpg/184731"

const players = [

{
id:1,
name:"MS Dhoni",
team:"CSK",
role:"Wicket Keeper",
image:dhoniImage,
imageFit:"cover",
imagePosition:"center",
runs:4200,
matches:250
},

{
id:2,
name:"Virat Kohli",
team:"RCB",
role:"Batsman",
image:viratImage,
runs:8000,
matches:260
},

{
id:3,
name:"Rohit Sharma",
team:"MI",
role:"Batsman",
image:rohitImage,
runs:6700,
matches:255
},

{
id:4,
name:"Sachin Tendulkar",
team:"MI",
role:"Batsman",
image:sachinImage,
runs:2334,
matches:78
},

{
id:5,
name:"Yuvraj Singh",
team:"KXIP",
role:"All Rounder",
image:yuvrajImage,
runs:2750,
matches:132
},

{
id:6,
name:"Chris Gayle",
team:"RCB",
role:"Batsman",
image:gayleImage,
runs:4965,
matches:142
},

{
id:7,
name:"AB de Villiers",
team:"RCB",
role:"Batsman",
image:abImage,
runs:5162,
matches:184
},

{
id:8,
name:"Suresh Raina",
team:"CSK",
role:"Batsman",
image:rainaImage,
runs:5528,
matches:205
},

{
id:9,
name:"Gautam Gambhir",
team:"KKR",
role:"Batsman",
image:gambhirImage,
runs:4217,
matches:154
},

{
id:10,
name:"Sourav Ganguly",
team:"KKR",
role:"Batsman",
image:gangulyImage,
imagePosition:"center top",
runs:1349,
matches:59
},

{
id:11,
name:"Shane Watson",
team:"CSK",
role:"All Rounder",
image:watsonImage,
imagePosition:"70% center",
runs:3874,
matches:145
},

{
id:12,
name:"Irfan Pathan",
team:"KXIP",
role:"All Rounder",
image:irfanImage,
imagePosition:"center top",
runs:1139,
matches:103
}

]

export default players
