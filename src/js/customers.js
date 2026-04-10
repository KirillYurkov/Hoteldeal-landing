// Получаем данные из нужного JSON файла
async function loadCustomersJSON() {
  try {
    let response = await fetch("./json_files/customers.json");
    //console.log(response);
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    let data = await response.json();
    //console.log(data);
    displayCustomers(data);
  } catch (error) {
    console.log(`Ошибка загрузки данных customers`);
  }
}

function displayCustomers(data) {
  //Куда выводим
  let customersDiv = document.querySelector(".swiper-wrapper");
  console.log(data.customers);
  data.customers.forEach((customer) => {
    if (data.customers && data.customers.length > 0) {
      let html = ` 
       <div class="swiper-slide"> 
<article class="customer-card" data-id="${customer.id}">
   <img class='customer-card__img' src="${customer.imgSrc}" alt="${customer.alt}">
    <h3 class="customer-card__title title--h3">${customer.title}</h3>
    <span class="customer-card__subtitle subtitle">${customer.subtitle}</span>
    <p class="cuctomer-card__desc desc--h3">${customer.desc}
</p>
</article>
</div>
                    `;
      customersDiv.insertAdjacentHTML("beforeend", html);
    }
  });
}
//Вызываем функцию после загрузки документа
loadCustomersJSON();
