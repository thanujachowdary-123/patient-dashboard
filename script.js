async function loadPatient() {

const data = [

{

name:"Jessica Taylor",

gender:"Female",

profile_picture:
"https://fedskillstest.ct.digital/4.png",

date_of_birth:"08/23/1996",

phone_number:"(415) 555-1234",

diagnosis_history:[

{
month:"Oct",
year:2023,

blood_pressure:{
systolic:{value:160},
diastolic:{value:78}
},

heart_rate:{value:78},

temperature:{value:98.6},

respiratory_rate:{value:20}

},

{
month:"Nov",
year:2023,

blood_pressure:{
systolic:{value:130},
diastolic:{value:96}
}

},

{
month:"Dec",
year:2023,

blood_pressure:{
systolic:{value:150},
diastolic:{value:91}
}

},

{
month:"Jan",
year:2024,

blood_pressure:{
systolic:{value:120},
diastolic:{value:61}
}

},

{
month:"Feb",
year:2024,

blood_pressure:{
systolic:{value:175},
diastolic:{value:73}
}

},

{
month:"Mar",
year:2024,

blood_pressure:{
systolic:{value:160},
diastolic:{value:78}
}

}

],

diagnostic_list:[

{
name:"Hypertension",
description:"Chronic high blood pressure",
status:"Under Observation"
},

{
name:"Type 2 Diabetes",
description:"Insulin resistance and elevated blood sugar",
status:"Cured"
},

{
name:"Asthma",
description:"Recurrent episodes of bronchial constriction",
status:"Inactive"
},

{
name:"Osteoarthritis",
description:"Degenerative joint disease",
status:"Untreated"
}

]

}

];


const patient = data[0];


/* PROFILE */

document.getElementById("profile").src =
patient.profile_picture;

document.getElementById("name").innerText =
patient.name;

document.getElementById("gender").innerText =
patient.gender;

document.getElementById("dob").innerText =
patient.date_of_birth;

document.getElementById("phone").innerText =
patient.phone_number;


/* STATS */

document.getElementById("heart").innerText =
"78 bpm";

document.getElementById("temp").innerText =
"98.6°F";

document.getElementById("resp").innerText =
"20 bpm";


/* CHART */

const labels =
patient.diagnosis_history.map(
x => `${x.month} ${x.year}`
);

const systolic =
patient.diagnosis_history.map(
x => x.blood_pressure.systolic.value
);

const diastolic =
patient.diagnosis_history.map(
x => x.blood_pressure.diastolic.value
);


const ctx =
document.getElementById("bpChart");


new Chart(ctx, {

type:"line",

data:{

labels:labels,

datasets:[

{

label:"Systolic",

data:systolic,

borderColor:"#2A8DF7",

backgroundColor:"transparent",

tension:0.4,

pointRadius:4,

borderWidth:3

},

{

label:"Diastolic",

data:diastolic,

borderColor:"#FF6384",

backgroundColor:"transparent",

tension:0.4,

pointRadius:4,

borderWidth:3

}

]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{
position:"top"
}

},

scales:{

x:{

ticks:{

maxRotation:0

}

},

y:{

min:60,

max:180

}

}

}

});


/* TABLE */

const tbody =
document.getElementById(
"diagnosticTable"
);

tbody.innerHTML = "";

patient.diagnostic_list.forEach(

item => {

tbody.innerHTML += `

<tr>

<td>${item.name}</td>

<td>${item.description}</td>

<td>${item.status}</td>

</tr>

`;

}

);

}

loadPatient();