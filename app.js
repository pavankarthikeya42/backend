const express =require('express')
const app=express();
const port = 4000;
const cors =require('cors')
require('./dbconfig/dbconfig');
const appoinmentRouter = require('./routing/appointment');
const contactRouter = require('./routing/contactRouter');
const userRouter = require('./routing/userRouting');
const patientRouter = require("./routing/patientRouting");
const treatmentRouter = require("./routing/treatmentRouting");
const subTreatmentRouter = require("./routing/subTreatmentRouting");
const locationRouter = require("./routing/locationRouting");
const userAppointmentRouter = require("./routing/userAppointmentRouting");


app.use(cors());
app.use(express.json());
app.use('/',appoinmentRouter);
app.use('/',contactRouter);
app.use('/',userRouter)
app.use("/", patientRouter);
app.use("/", treatmentRouter);
app.use("/", subTreatmentRouter);
app.use("/", locationRouter);
app.use("/", userAppointmentRouter);

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);   
})