let appliances =
JSON.parse(localStorage.getItem("appliances")) || [];

let energyChart;
let roomChart;

function saveData(){
localStorage.setItem(
"appliances",
JSON.stringify(appliances)
);
}

function addAppliance(){

const name =
document.getElementById("name").value;

const room =
document.getElementById("room").value;

const wattage =
Number(document.getElementById("wattage").value);

const hours =
Number(document.getElementById("hours").value);

const quantity =
Number(document.getElementById("quantity").value);

if(!name || !wattage || !hours || !quantity){
alert("Fill all fields");
return;
}

appliances.push({
name,
room,
wattage,
hours,
quantity
});

saveData();

document.getElementById("name").value="";
document.getElementById("wattage").value="";
document.getElementById("hours").value="";
document.getElementById("quantity").value="";

loadTable();
updateDashboard();
}

function deleteAppliance(index){

appliances.splice(index,1);

saveData();

loadTable();
updateDashboard();
}

function loadTable(){

const table =
document.getElementById("applianceTable");

table.innerHTML="";

appliances.forEach((a,index)=>{

const daily =
(a.wattage*a.hours*a.quantity)/1000;

table.innerHTML += `
<tr>
<td>${a.name}</td>
<td>${a.room}</td>
<td>${a.wattage}</td>
<td>${a.hours}</td>
<td>${a.quantity}</td>
<td>${daily.toFixed(2)}</td>
<td>
<button onclick="deleteAppliance(${index})">
Delete
</button>
</td>
</tr>
`;
});
}

function updateDashboard(){

let dailyUnits=0;

const applianceLabels=[];
const applianceData=[];

const roomTotals={
Bedroom:0,
Kitchen:0,
Hall:0
};

appliances.forEach(a=>{

const daily =
(a.wattage*a.hours*a.quantity)/1000;

dailyUnits += daily;

applianceLabels.push(a.name);
applianceData.push(daily);

roomTotals[a.room]+=daily;

});

const monthlyUnits =
dailyUnits*30;

const tariff =
Number(document.getElementById("tariff").value);

const bill =
monthlyUnits*tariff;

document.getElementById(
"totalAppliances"
).innerText = appliances.length;

document.getElementById(
"dailyUnits"
).innerText = dailyUnits.toFixed(2);

document.getElementById(
"monthlyUnits"
).innerText = monthlyUnits.toFixed(2);

document.getElementById(
"estimatedBill"
).innerText = "₹"+bill.toFixed(2);

showHighest(applianceLabels,applianceData);

showSuggestions();

drawCharts(
applianceLabels,
applianceData,
roomTotals
);
}

function showHighest(labels,data){

if(data.length===0){

document.getElementById(
"highestConsumer"
).innerText="No appliance added";

return;
}

let max=Math.max(...data);

let index=data.indexOf(max);

document.getElementById(
"highestConsumer"
).innerHTML=
`⚡ ${labels[index]} consumes
${max.toFixed(2)} kWh/day`;
}

function showSuggestions(){

const ul =
document.getElementById(
"suggestionList"
);

ul.innerHTML="";

const suggestions=[];

appliances.forEach(a=>{

const daily =
(a.wattage*a.hours*a.quantity)/1000;

if(daily>5){
suggestions.push(
`Reduce usage of ${a.name}`
);
}

if(a.name.toLowerCase().includes("ac")){
suggestions.push(
"Set AC temperature between 24°C and 26°C"
);
}
});

if(suggestions.length===0){

suggestions.push(
"Excellent! Energy usage is efficient."
);
}

suggestions.forEach(s=>{

ul.innerHTML += `<li>✅ ${s}</li>`;

});
}

function drawCharts(
labels,
data,
roomTotals
){

if(energyChart){
energyChart.destroy();
}

energyChart = new Chart(
document.getElementById("energyChart"),
{
type:"bar",
data:{
labels:labels,
datasets:[{
label:"Daily kWh",
data:data,
backgroundColor:"#ffd600"
}]
}
});

if(roomChart){
roomChart.destroy();
}

roomChart = new Chart(
document.getElementById("roomChart"),
{
type:"pie",
data:{
labels:Object.keys(roomTotals),
datasets:[{
data:Object.values(roomTotals),
backgroundColor:[
"#ffd600",
"#2196f3",
"#4caf50"
]
}]
}
});
}

loadTable();
updateDashboard();