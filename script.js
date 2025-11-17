//SELECIONA OS ELEMENTOS DIGITADOS PELO USER

const data_agendamento = document.getElementById("date")
const hoursList = document.getElementById("hours");
const client = document.getElementById("client");
const form = document.querySelector(".form");
const scheduleAside = document.querySelector(".schedule");

const today = new Date();

// Formata a data para "YYYY-MM-DD" 
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0'); // +1 porque meses começam em 0
const day = String(today.getDate()).padStart(2, '0');
const todayString = `${year}-${month}-${day}`;

// Define a data mínima do input como hoje
data_agendamento.min = todayString;

let selectedDate = null;
let selectedHourElement = null;
let clientName = null;

//captura valor da data atual de agendamento
data_agendamento.oninput = () => {
  selectedDate = data_agendamento.value;
  // console.log(selectedDate)
}


//captura a hora do agendamento 
hoursList.onclick = (event) => {

  const clickedElement = event.target;
  if (
    clickedElement.classList.contains("hour") &&
    clickedElement.classList.contains("hour-available")
  ) {

  selectedHourElement = clickedElement;
  // console.log(selectedHourElement); 
  
  const previouslySelected = hoursList.querySelector(".hour-selected");
    if (previouslySelected) {
      previouslySelected.classList.remove("hour-selected");
    }
    clickedElement.classList.add("hour-selected");
}}

//captura valor do nome do cliente
client.oninput = () => {
  clientName = client.value;
  // console.log(clientName)
}

//cancelamento
scheduleAside.onclick = (event) => {
  if (event.target.classList.contains("cancel-icon")) {
    const appointmentLi = event.target.parentElement;
    const hourValue = appointmentLi.querySelector("strong").textContent;
    const hourElementToReenable = hoursList.querySelector(
      `li[value="${hourValue}"]`
      );

  if (hourElementToReenable) {
      hourElementToReenable.classList.remove("hour-unavailable");
      hourElementToReenable.classList.add("hour-available");
    }
    appointmentLi.remove();   
  }
 };   

 //form
form.onsubmit = (event) => { 
  event.preventDefault();

  const selectedHourValue = selectedHourElement
    ? selectedHourElement.getAttribute("value")
    : null;

  
  if (!selectedDate || !selectedHourElement || !clientName) {
    alert("Por favor, preencha todos os campos: Data, Hora e Cliente.");
    return;
  }

  
  // Vemos se o item da lista tem a classe hour-unavailable
  if (selectedHourElement.classList.contains("hour-unavailable")) {
    alert(
      "Opa! Esse horário não está mais disponível. Por favor, escolha outro."
    );
    return; 
  }
  //msg de confirmação
  alert(
    `Agendamento confirmado com sucesso!
    Cliente: ${clientName}
    Data: ${selectedDate}
    Hora: ${selectedHourValue}`
  );

  const hour = parseInt(selectedHourValue.split(":")[0]);

  let targetListId;
  
  // 2. Decidir qual <ul> usar
  if (hour < 13) {
    targetListId = "period-morning";
  } else if (hour < 19) {
    targetListId = "period-afternoon";
  } else {
    targetListId = "period-night";
  }

  
  const targetList = document.getElementById(targetListId);

 
  const newAppointment = document.createElement("li");

  // 5. Preencher o <li> com as informações do agendamento
  newAppointment.innerHTML = `
    <strong>${selectedHourValue}</strong>
    <span>${clientName}</span>
    <img
      src="./src/assets/cancel.svg"
      alt="Cancelar"
      class="cancel-icon"
    />
  `;

  
  targetList.appendChild(newAppointment);

  selectedHourElement.classList.remove("hour-available");
  selectedHourElement.classList.remove("hour-selected"); // Limpa a seleção
  selectedHourElement.classList.add("hour-unavailable");

  form.reset(); 
  data_agendamento.value = ""; 
  selectedDate = null;
  selectedHourElement = null; 
  clientName = null;
  
};