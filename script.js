// [image, [mini, standard, large] in GEL, en, ru, ka]
const items = [
 ["chicken",[11,15,19],"Chicken Panini","Панини с курицей","პანინი ქათმის ხორცით"],
 ["pork",[12,17,22],"Pulled Pork Panini","Панини с рваной свининой","პანინი დაძენძილი ღორის ხორცით"],
 ["salami",[11,15,19],"Salami Panini","Панини с салями","პანინი სალიამით"],
 ["ham",[12,16,21],"Ham & Bacon Panini","Панини с ветчиной и беконом","პანინი ლორით და ბეკონით"],
 ["tuna",[12,16,21],"Tuna Panini","Панини с тунцом","პანინი თინუსით"],
 ["shrimp",[13,17,23],"Shrimp Panini","Панини с креветками","პანინი კრევეტებით"],
 ["crispy",[null,18,24],"Crispy Chicken Panini","Панини с хрустящей курицей","პანინი ხრაშუნა ქათმით"],
 ["mortadella",[null,18,24],"Mortadella Panini","Панини с мортаделлой","პანინი მორტადელათი"],
 ["prosciutto",[null,20,25],"Prosciutto Panini","Панини с прошутто","პანინი პროშუტოთი"],
 ["chorizo",[null,20,25],"Chorizo Panini","Панини с чоризо","პანინი ჩორიზოთი"],
 ["cheese",[null,17,23],"Four Cheese Panini","Панини четыре сыра","პანინი ოთხი ყველით"]
];
const text = {
 en:{menu:"Menu",find:"Find us",title:"Hot, pressed panini in Batumi",lead:"Eleven fillings, from chicken and shrimp to four cheeses.",see:"See the menu",route:"Where we are",mini:"Mini",std:"Standard",large:"Large",where:"Come visit us in Batumi.",open:"Open in Google Maps",na:"No mini size"},
 ru:{menu:"Меню",find:"Как нас найти",title:"Горячие панини с гриля в Батуми",lead:"Одиннадцать начинок: от курицы и креветок до четырёх сыров.",see:"Смотреть меню",route:"Где мы",mini:"Мини",std:"Стандарт",large:"Большой",where:"Ждём вас в Батуми.",open:"Открыть в Google Картах",na:"Нет мини-размера"},
 ka:{menu:"მენიუ",find:"გვიპოვეთ",title:"ცხელი პანინი ბათუმში",lead:"თერთმეტი შიგთავსი: ქათმიდან და კრევეტებიდან ოთხ ყველამდე.",see:"მენიუს ნახვა",route:"სად ვართ",mini:"მინი",std:"სტანდარტული",large:"დიდი",where:"გელოდებით ბათუმში.",open:"Google Maps-ში გახსნა",na:"მინი ზომა არ არის"}
};
const col = {en:2, ru:3, ka:4};
let lang = "en", size = 1;
try { const s = localStorage.getItem("lang"); if (text[s]) lang = s; } catch {}

function render() {
  const t = text[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = t[el.dataset.i]);
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  document.querySelectorAll("[data-size]").forEach(b => b.classList.toggle("on", +b.dataset.size === size));
  document.getElementById("cards").innerHTML = items.map((i, n) => {
    const price = i[1][size], name = i[col[lang]];
    return `<article class="${price ? "" : "na"}" style="--n:${n}"><img src="img/${i[0]}.png" alt="${name}"><h3>${name}</h3><div class="price">${price ? price + " ₾" : t.na}</div></article>`;
  }).join("");
}
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.lang) { lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch {} }
  if (b.dataset.size) size = +b.dataset.size;
  render();
});
render();

// fade sections in as they scroll into view
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll("#menu h2, #find > *").forEach(el => { el.classList.add("reveal"); io.observe(el); });
}
