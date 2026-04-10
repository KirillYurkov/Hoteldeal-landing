// Получаем данные из нужного JSON файла
async function loadRoomsJSON() {
  try {
    let response = await fetch("./json_files/rooms.json");
    //console.log(response);
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    let data = await response.json();
    //console.log(data);
    displayRooms(data);
  } catch (error) {
    console.log(`Ошибка загрузки данных rooms`);
  }
}

function displayRooms(data) {
  //Куда выводим
  let roomsDiv = document.querySelector(".room__cards");
  console.log(data.users);
  data.rooms.forEach((room) => {
    if (data.rooms && data.rooms.length > 0) {
      let html = ` 
     <article class="room-card">
  <div class="room-card__img">
    <img src="${room.imgSrc}" alt="${room.alt}" data-id="${room.id}"/>
  </div>
  <div class="room-card__info">
    <h3 class="room-card__title">${room.title}</h3>
    <ul class="room-card__list">
      <li class="room-card__item room-card__item--size">${room.size}</li>
      <li class="room-card__item room-card__item--bed">${room.bed}</li>
      <li class="room-card__item room-card__item--bath">${room.bath}</li>
    </ul>
    <div class="room-card__cost">
      <span class="room__price">${room.price}</span> /
      <span class="room__hight">Night</span>
    </div>
  </div>
</article>
                    `;
      roomsDiv.insertAdjacentHTML("beforeend", html);
    }
  });
}
//Вызываем функцию после загрузки документа
loadRoomsJSON();
