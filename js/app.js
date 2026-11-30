 // JS nesnesi 
 const object = {
     ad: "deniz",
     yas:20
 };
 console.log("başlangıç nesnesi : ", object);

 // JS 
 const metin = JSON.stringify(object);
 console.log("JSON formatı: ", metin);
 console.log(typeof metin);

 // JSON formatını JS nesnesine dönüştürme (sunucudan veri alınacağı zaman)
 const object2 = JSON.parse(metin);
 console.log("JS nesnesi:",object);
 console.log(typeof object2);


// localstroge ile kaydetme
 localStorage.setItem("gülcan", "atilla");

// localstroge ile okuma
console.log("tema:", localStroge.getItem("tema"));

