fetch('https://matt-pen.github.io/EventReg-API/Registrations.json')
.then(response => response.json())
.then(data => console.log(data))